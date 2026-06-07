import { useState, useRef, useEffect } from "react";

import toast from "react-hot-toast";

import {
  Bot,
  User,
  Sparkles,
  Send,
} from "lucide-react";

import useAIStore from "../store/useAIStore";

function AIPage() {
  const [prompt, setPrompt] =
    useState("");

  const inputRef = useRef(null);
  const bottomRef = useRef(null);

  const {
    messages,
    sendMessage,
    loading,
  } = useAIStore();

  const suggestions = [
    "Best laptop under ₹60000",
    "Best gaming phone under ₹30000",
    "Best headphones for coding",
    "Gift ideas under ₹2000",
    "Best monitor for programming",
    "Top smartwatches under ₹5000",
  ];

  useEffect(() => {
    bottomRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages, loading]);

  const handleSubmit =
    async (e) => {
      e.preventDefault();

      if (!prompt.trim()) {
        toast.error(
          "Please enter a prompt"
        );
        return;
      }

      await sendMessage(prompt);

      setPrompt("");

      inputRef.current?.focus();
    };

  const handleSuggestion = (
    text
  ) => {
    setPrompt(text);

    setTimeout(() => {
      bottomRef.current?.scrollIntoView({
        behavior: "smooth",
      });

      inputRef.current?.focus();
    }, 100);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">

      {/* Header */}

      <div className="mb-8">

        <div className="flex items-center gap-3 mb-3">

          <div className="bg-blue-600 text-white p-3 rounded-xl">
            <Sparkles size={24} />
          </div>

          <div>
            <h1 className="text-4xl font-bold">
              AI Shopping Assistant
            </h1>

            <p className="text-gray-500">
              Ask for recommendations,
              comparisons and buying advice
            </p>
          </div>

        </div>

      </div>

      {/* Suggestions */}

      <div className="flex flex-wrap gap-3 mb-6">

        {suggestions.map(
          (item) => (
            <button
              key={item}
              onClick={() =>
                handleSuggestion(
                  item
                )
              }
              className="bg-white border px-4 py-2 rounded-full hover:bg-gray-50 text-sm"
            >
              {item}
            </button>
          )
        )}

      </div>

      {/* Chat Area */}

      <div className="bg-white border rounded-2xl overflow-hidden">

        <div className="h-[550px] overflow-y-auto p-6">

          {messages.length === 0 && (
            <div className="h-full flex flex-col justify-center items-center text-center">

              <Bot
                size={60}
                className="text-blue-600 mb-4"
              />

              <h2 className="text-2xl font-bold mb-2">
                Welcome To AI Assistant
              </h2>

              <p className="text-gray-500 max-w-md">
                Ask anything about
                products, gadgets,
                laptops, phones,
                accessories and shopping.
              </p>

            </div>
          )}

          {messages.map(
            (message, index) => (
              <div
                key={index}
                className={`flex mb-5 ${
                  message.role ===
                  "user"
                    ? "justify-end"
                    : "justify-start"
                }`}
              >

                <div
                  className={`flex gap-3 max-w-[85%] ${
                    message.role ===
                    "user"
                      ? "flex-row-reverse"
                      : ""
                  }`}
                >

                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center ${
                      message.role ===
                      "user"
                        ? "bg-blue-600 text-white"
                        : "bg-gray-100"
                    }`}
                  >
                    {message.role ===
                    "user" ? (
                      <User
                        size={18}
                      />
                    ) : (
                      <Bot
                        size={18}
                      />
                    )}
                  </div>

                  <div
                    className={`rounded-2xl px-4 py-3 ${
                      message.role ===
                      "user"
                        ? "bg-blue-600 text-white"
                        : "bg-gray-100 text-gray-800"
                    }`}
                  >
                    <p className="whitespace-pre-wrap">
                      {
                        message.text
                      }
                    </p>
                  </div>

                </div>

              </div>
            )
          )}

          {loading && (
            <div className="flex gap-3">

              <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center">
                <Bot size={18} />
              </div>

              <div className="bg-gray-100 px-4 py-3 rounded-2xl">
                Thinking...
              </div>

            </div>
          )}

          <div ref={bottomRef}></div>

        </div>

        {/* Input */}

        <form
          onSubmit={
            handleSubmit
          }
          className="border-t p-4 flex gap-3"
        >

          <input
            ref={inputRef}
            type="text"
            value={prompt}
            onChange={(e) =>
              setPrompt(
                e.target.value
              )
            }
            placeholder="Ask AI for recommendations..."
            className="flex-1 border rounded-xl px-4 py-3 outline-none focus:border-blue-500"
          />

          <button
            type="submit"
            disabled={loading}
            className="bg-blue-600 text-white px-6 rounded-xl hover:bg-blue-700 flex items-center gap-2"
          >
            <Send size={18} />

            {loading
              ? "Sending..."
              : "Send"}
          </button>

        </form>

      </div>

    </div>
  );
}

export default AIPage;