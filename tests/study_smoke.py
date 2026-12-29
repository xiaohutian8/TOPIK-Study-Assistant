"""Browser smoke test. Uses a temporary profile with a synthetic clock and no network."""

import datetime as dt
import json
from pathlib import Path

from playwright.sync_api import expect, sync_playwright

PAGE = (Path(__file__).resolve().parents[1] / "index.html").as_uri()


def backup(page):
    page.locator("#settingsBtn").click()
    with page.expect_download() as info:
        page.locator("#exportBtn").click()
    content = json.loads(Path(info.value.path()).read_text("utf-8-sig"))
    page.locator("#closeModal").click()
    return content


def check(page):
    errors = []
    page.on("pageerror", lambda error: errors.append(str(error)))
    start = dt.datetime(2030, 1, 1, 12, tzinfo=dt.timezone.utc)
    page.clock.set_fixed_time(start)
    page.context.set_offline(True)
    page.goto(PAGE)
    expect(page.locator("#progtext")).to_contain_text("0 / 44")
    expect(page.locator(".opts")).to_have_count(30)
    expect(page.locator("#count, #cfgExam, input[type=date]")).to_have_count(0)
    initial = backup(page)
    assert "calendar" not in initial and "exam" not in initial["cfg"]
    assert initial["st"] == dict(done=[], dict=[], hard=[], streak={}) and not initial["ans"]

    due = page.locator("#reviewBtn b")
    page.locator("#sec-words .add-review").click()
    expect(due).to_have_text("20")
    page.locator(".review-face").click()
    expect(page.locator("dialog .formLine")).to_have_count(2)
    page.locator(".review-known").click()
    expect(due).to_have_text("19")
    page.locator(".review-undo").click()
    expect(due).to_have_text("20")
    first = page.locator(".review-face .fc-ko").inner_text()
    page.locator(".review-again").click()
    expect(page.locator(".review-face .fc-ko")).not_to_have_text(first)
    page.locator(".review-face").click()
    page.locator(".review-known").click()
    page.locator(".review-close").click()
    page.reload()
    expect(due).to_have_text("19")
    updated = backup(page)
    assert len(updated["st"]["review"]) == 20
    assert updated["ans"] == initial["ans"] and updated["st"]["hard"] == []
    page.clock.set_fixed_time(start + dt.timedelta(days=1))
    page.reload()
    expect(due).to_have_text("20")
    assert page.evaluate("document.documentElement.scrollWidth <= innerWidth")
    assert not errors, errors


if __name__ == "__main__":
    with sync_playwright() as browser_api:
        browser = browser_api.chromium.launch()
        try:
            check(browser.new_page(viewport={"width": 360, "height": 800}, timezone_id="Asia/Seoul"))
        finally:
            browser.close()
    print("Clean offline start, review, undo and next day passed.")
