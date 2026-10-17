import { useState } from "react";
import Dialog from "./Dialog";

function PromptDialog({
  title,
  message,
  defaultValues,
  type = "info",
  onAction,
  actionText = "OK",
  confirmText,
  cancelText,
  subs,
  setSubs,
}) {
  function handleSetSubs(value) {
    setSubs(value);
  }

  return (
    <Dialog title={title} isOpen={true} message={message}>
      <div className="flex items-center justify-center">
        <input
          className="w-1/2 rounded-lg bg-amber-100 text-center text-amber-950"
          inputMode="numeric"
          type="number"
          placeholder="enter subs"
          value={subs}
          onChange={(e) => {
            setSubs(parseInt(e.target.value));
          }}
        />
        <span className="flex w-2/3 justify-around gap-x-2 px-2">
          {defaultValues.map((value, index) => (
            <button
              className={`rounded-lg bg-(--primary-bg) px-4 py-1 ${subs === value && "bg-blue-500"}`}
              key={index}
              onClick={() => {
                handleSetSubs(value);
              }}
            >
              {" "}
              {value}
            </button>
          ))}
        </span>
      </div>
      <div className="flex justify-around">
        <button>{cancelText}</button>
        <button>{confirmText}</button>
      </div>
    </Dialog>
  );
}

export default PromptDialog;
