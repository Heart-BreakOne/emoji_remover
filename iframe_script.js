chrome.storage.sync.get(["emojiToggle", "badgeToggle", "reactionToggle"], (result) => {
	const em = result.emojiToggle !== false;
	const bgd = result.badgeToggle !== false;
	const rct = result.reactionToggle !== false;

	if (!em && !bgd && !rct) return;

	const inject = () => {
		const iframe = document.querySelector('iframe');
		if (iframe && iframe.src.includes('live_chat')) {
			chrome.runtime.sendMessage({
				type: "inject",
				frameUrl: iframe.src
			});
		} else {
			setTimeout(inject, 1000);
		}
	};

	inject();
});

