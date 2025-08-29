chrome.storage.sync.get(["emojiToggle", "badgeToggle", "reactionToggle", "emptyToggle"], (result) => {
	const emojiEnabled = result.emojiToggle !== false;
	const badgeEnabled = result.badgeToggle !== false;
	const reactionEnabled = result.reactionToggle !== false;
	const emptyEnabled = result.emptyToggle !== false;

	if (!emojiEnabled && !badgeEnabled && !reactionEnabled) return;

	function removeEmojis() {
		if (!emojiEnabled) return;
		const emojiElements = document.querySelectorAll('[id^="emoji-"]');
		emojiElements.forEach(emoji => {
			if (/^emoji-\d+$/.test(emoji.id)) {
				emoji.remove();
			}
		});
	}

	function removeBadges() {
		if (!badgeEnabled) return;
		const badgeElements = document.querySelectorAll(".yt-live-chat-author-badge-renderer");
		badgeElements.forEach(badge => {
			badge.remove();
		});
	}

	function removeReactions() {
		if (!reactionEnabled) return;
		const selectors = [
			"yt-reaction-control-panel-view-model",
			"yt-reaction-control-panel-overlay-view-model"
		];
		selectors.forEach(selector => {
			document.querySelectorAll(selector).forEach(reaction => reaction.remove());
		});
	}

	function removeEmpty() {
		if (!emojiEnabled || !emptyEnabled) return;

		const items = document.querySelectorAll('.yt-live-chat-item-list-renderer');
		items.forEach(item => {
			const messageSpan = item.querySelector('span#message');
			if (messageSpan && messageSpan.textContent.trim() === '') {
				item.remove();
			}
		});
	}

	const interval = setInterval(() => {
		const chatContainer = document.querySelector('#chat-messages');
		if (chatContainer) {
			clearInterval(interval);

			removeEmojis();
			removeBadges();
			removeReactions();
			removeEmpty();

			if (emojiEnabled || badgeEnabled) {
				const observer = new MutationObserver(() => {
					removeEmojis();
					removeBadges();
					removeEmpty();
				});

				observer.observe(chatContainer, {
					childList: true,
					subtree: true
				});
			}
		}
	}, 500);
});
