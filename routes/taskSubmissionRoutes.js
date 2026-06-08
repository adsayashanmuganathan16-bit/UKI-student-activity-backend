const router = require("express").Router();
const controller = require("../controllers/taskSubmissionController"); // 'c' என்று மாற்றாமல் 'controller' என்று முழுமையாகப் பயன்படுத்துங்கள்

router.post("/", controller.submit);
router.get("/", controller.getAll); // இதுதான் லைன் 5

module.exports = router;