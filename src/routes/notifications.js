const router = require("express").Router();
let { NOTIFICATIONS } = require("../data/seed");

router.get("/", (req, res) => {
  const { unread, type } = req.query;
  let list = [...NOTIFICATIONS];
  if (unread === "true") list = list.filter(n => !n.read);
  if (type) list = list.filter(n => n.type === type);
  res.json({ count: list.length, unreadCount: list.filter(n => !n.read).length, notifications: list });
});

router.patch("/:id/read", (req, res) => {
  const n = NOTIFICATIONS.find(x => x.id === req.params.id);
  if (!n) return res.status(404).json({ error: "Notification not found" });
  n.read = true;
  res.json(n);
});

router.patch("/read-all", (req, res) => {
  NOTIFICATIONS.forEach(n => { n.read = true; });
  res.json({ message: "All notifications marked as read" });
});

module.exports = router;
