chrome.runtime.onInstalled.addListener(() => {
	chrome.storage.sync.set({
		emojiToggle: true,
		badgeToggle: true,
		reactionToggle: true,
		emptyToggle: true
	});
});

chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
	if (message.type === "inject") {
		chrome.scripting.executeScript({
			target: {
				tabId: sender.tab.id,
				allFrames: true
			},
			files: ["content_script.js"]
		});
	}
});
