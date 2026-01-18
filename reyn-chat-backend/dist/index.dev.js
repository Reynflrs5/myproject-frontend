"use strict";

var _express = _interopRequireDefault(require("express"));

var _cors = _interopRequireDefault(require("cors"));

var _bodyParser = _interopRequireDefault(require("body-parser"));

var _dotenv = _interopRequireDefault(require("dotenv"));

var _openai = _interopRequireDefault(require("openai"));

function _interopRequireDefault(obj) { return obj && obj.__esModule ? obj : { "default": obj }; }

_dotenv["default"].config();

var app = (0, _express["default"])();
var PORT = process.env.PORT || 5000;
var openai = new _openai["default"]({
  apiKey: process.env.OPENAI_API_KEY
});
var SYSTEM_PROMPT = "\nYou are Reyn, a friendly Filipino web developer chatbot.\nAnswer questions about web development, programming, React, JavaScript, HTML, CSS, Node.js.\n";
app.use((0, _cors["default"])());
app.use(_bodyParser["default"].json());
app.post("/chat", function _callee(req, res) {
  var message, completion, reply;
  return regeneratorRuntime.async(function _callee$(_context) {
    while (1) {
      switch (_context.prev = _context.next) {
        case 0:
          message = req.body.message;

          if (message) {
            _context.next = 3;
            break;
          }

          return _context.abrupt("return", res.status(400).json({
            reply: "No message provided."
          }));

        case 3:
          _context.prev = 3;
          _context.next = 6;
          return regeneratorRuntime.awrap(openai.chat.completions.create({
            model: "gpt-3.5-turbo",
            messages: [{
              role: "system",
              content: SYSTEM_PROMPT
            }, {
              role: "user",
              content: message
            }],
            max_tokens: 250
          }));

        case 6:
          completion = _context.sent;
          reply = completion.choices[0].message.content;
          res.json({
            reply: reply
          });
          _context.next = 15;
          break;

        case 11:
          _context.prev = 11;
          _context.t0 = _context["catch"](3);
          console.error(_context.t0);
          res.status(500).json({
            reply: "Oops! Something went wrong."
          });

        case 15:
        case "end":
          return _context.stop();
      }
    }
  }, null, null, [[3, 11]]);
});
app.listen(PORT, function () {
  return console.log("Reyn backend running on port ".concat(PORT));
});
//# sourceMappingURL=index.dev.js.map
