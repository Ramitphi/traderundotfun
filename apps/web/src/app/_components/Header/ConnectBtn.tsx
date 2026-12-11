"use client";

import { useEffect, useRef, useState } from "react";
import { FiCheck, FiChevronDown, FiCopy } from "react-icons/fi";
import { useTradeWallet } from "~/app/_hooks/useTradeWallet";
import { useWalletBalance } from "~/app/_hooks/useWalletBalance";
import { truncateAdd } from "~/app/_utils/helpers";

const ConnectBtn = () => {
  const modalRef = useRef<HTMLDivElement | null>(null);

  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const [isCopied, setIsCopied] = useState(false);

  const [isModalOpen, setIsModalOpen] = useState(false);

  const { address, isConnected, ready, connect, authenticated, logout } =
    useTradeWallet();

  const {
    data: balance,
    isLoading: isBalanceLoading,
    isError: isBalanceError,
  } = useWalletBalance();

  const handleCopyAddress = async () => {
    if (!address) return;

    try {
      await navigator.clipboard.writeText(address);
      setIsCopied(true);

      if (timerRef.current !== null) {
        clearTimeout(timerRef.current);
      }

      timerRef.current = setTimeout(() => setIsCopied(false), 2000);
    } catch (error) {
      console.error("Failed to copy address:", error);
    }
  };

  const handleDisconnect = async () => {
    try {
      await logout();
      setIsModalOpen(false);
      setIsCopied(false);
    } catch (error) {
      console.error("Failed in logout :", error);
    }
  };

  useEffect(() => {
    if (!isModalOpen) return;

    const handleOutsideClick = (e: MouseEvent) => {
      if (!modalRef.current) return;

      if (e.target instanceof Node) {
        if (!modalRef.current?.contains(e.target)) {
          setIsModalOpen(false);
        }
      }
    };

    document.addEventListener("click", handleOutsideClick);

    return () => {
      document.removeEventListener("click", handleOutsideClick);
    };
  }, [isModalOpen]);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        clearTimeout(timerRef.current);
      }
    };
  }, []);

  return (
    <div className="relative">
      {isConnected ? (
        <div ref={modalRef}>
          <button
            aria-expanded={isModalOpen}
            className="bg-accent text-page flex min-h-11 cursor-pointer items-center gap-2 px-3 text-sm font-bold tracking-wider uppercase transition sm:px-4"
            onClick={() => setIsModalOpen((prev) => !prev)}
            type="button"
          >
            {truncateAdd(address)}

            <FiChevronDown
              className={`transition-transform ${isModalOpen ? "rotate-180" : ""}`}
              size={16}
            />
          </button>

          {isModalOpen ? (
            <div className="absolute top-full right-0 z-50 mt-3 w-72 rounded-xl border border-zinc-800 bg-[#141416] p-3 text-white shadow-2xl">
              <div className="flex items-center gap-3 p-2">
                <div className="flex size-11 items-center justify-center rounded-xl bg-zinc-800 text-xl text-lime-400">
                  ◎
                </div>

                <div>
                  <p className="text-sm font-semibold">
                    {truncateAdd(address)}
                  </p>
                </div>
              </div>

              <div className="mt-3 rounded-lg bg-zinc-800/50 p-4">
                <p className="text-xs text-zinc-400">Available balance</p>

                <p className="mt-2 text-2xl font-semibold tracking-tight">
                  {isBalanceLoading
                    ? "loading..."
                    : isBalanceError
                      ? "Error in loading balance"
                      : typeof balance === "number" &&
                        `${balance?.toFixed(3)} SOL`}
                </p>
              </div>

              <div className="my-3 h-px bg-zinc-800" />

              <button
                className="flex w-full cursor-pointer items-center gap-2 rounded-lg px-3 py-3 text-left text-sm text-zinc-300 transition-colors hover:bg-zinc-800"
                onClick={handleCopyAddress}
                type="button"
              >
                {isCopied ? (
                  <FiCheck className="text-yes-ink" size={15} />
                ) : (
                  <FiCopy size={15} />
                )}
                {isCopied ? "Copied" : "Copy address"}
              </button>

              <button
                className="w-full cursor-pointer rounded-lg px-3 py-3 text-left text-sm text-red-400 transition-colors hover:bg-red-500/10"
                onClick={handleDisconnect}
                type="button"
              >
                Disconnect wallet
              </button>
            </div>
          ) : null}
        </div>
      ) : (
        <button
          className="cursor-pointer rounded-lg bg-lime-400 px-5 py-2.5 text-sm font-semibold text-black transition-colors hover:bg-lime-300 disabled:cursor-not-allowed disabled:opacity-50"
          disabled={!ready}
          onClick={connect}
          type="button"
        >
          {!ready
            ? "Loading..."
            : authenticated
              ? "Connecting"
              : "Connect wallet"}
        </button>
      )}
    </div>
  );
};

export default ConnectBtn;
