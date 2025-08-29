const tggIds = ["emojiToggle", "badgeToggle", "reactionToggle", "emptyToggle"];
const tggs = tggIds.map(id => document.getElementById(id));

chrome.storage.sync.get(tggIds, (result) => {
	tggIds.forEach((id, index) => {
		tggs[index].checked = result[id] !== false;
	});
});

tggIds.forEach((id, index) => {
	tggs[index].addEventListener("change", () => {
		chrome.storage.sync.set({ [id]: tggs[index].checked });
	});
});
