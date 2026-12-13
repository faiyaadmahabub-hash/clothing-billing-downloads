const tabList = document.querySelector(".preview-tabs");
const tabs = Array.from(tabList.querySelectorAll('[role="tab"]'));

function selectTab(activeTab) {
  for (const tab of tabs) {
    const selected = tab === activeTab;
    tab.setAttribute("aria-selected", String(selected));
    tab.tabIndex = selected ? 0 : -1;
    document.getElementById(tab.getAttribute("aria-controls")).hidden = !selected;
  }
}

tabList.hidden = false;
tabList.addEventListener("click", (event) => {
  const tab = event.target.closest('[role="tab"]');
  if (tab) selectTab(tab);
});
tabList.addEventListener("keydown", (event) => {
  const current = tabs.indexOf(event.target);
  if (current < 0) return;

  const next = {
    ArrowLeft: (current - 1 + tabs.length) % tabs.length,
    ArrowRight: (current + 1) % tabs.length,
    Home: 0,
    End: tabs.length - 1,
  }[event.key];
  if (next === undefined) return;

  event.preventDefault();
  selectTab(tabs[next]);
  tabs[next].focus();
});

const shareButton = document.getElementById("share-page");
const shareStatus = document.getElementById("share-status");
const shareFallback = document.getElementById("share-fallback");
const shareUrl = document.getElementById("share-url");
const pageUrl = document.querySelector('link[rel="canonical"]').href;

shareButton.hidden = false;
shareButton.addEventListener("click", async () => {
  shareStatus.textContent = "";
  shareFallback.hidden = true;

  if (navigator.share) {
    try {
      await navigator.share({ title: "Download My Sales Book for Android", url: pageUrl });
      return;
    } catch (error) {
      if (error.name === "AbortError") return;
    }
  }

  try {
    await navigator.clipboard.writeText(pageUrl);
    shareStatus.textContent = "Download page link copied.";
  } catch {
    shareUrl.value = pageUrl;
    shareFallback.hidden = false;
    shareUrl.focus();
    shareUrl.select();
  }
});
