"use client";

import { motion, AnimatePresence } from "framer-motion";

type Props = {
  open: boolean;
  onClose: () => void;
  onConfirm: () => void;
  projectName: string;
};

export default function DeleteProjectModal({
  open,
  onClose,
  onConfirm,
  projectName,
}: Props) {
  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />

          <motion.div
            initial={{ opacity: 0, scale: .9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: .9 }}
            className="fixed left-1/2 top-1/2 z-50 w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-3xl border border-red-500/20 bg-[#111827] p-8"
          >
            <div className="text-6xl">🗑️</div>

            <h2 className="mt-4 text-3xl font-black">
              Delete Project?
            </h2>

            <p className="mt-4 text-gray-400">
              <span className="font-semibold text-white">
                {projectName}
              </span>

              <br />
              <br />

              This action cannot be undone.

              All AI generations inside this project
              will be permanently removed.
            </p>

            <div className="mt-8 flex gap-3">

              <button
                onClick={onClose}
                className="flex-1 rounded-xl border border-white/10 py-3"
              >
                Cancel
              </button>

              <button
                onClick={onConfirm}
                className="flex-1 rounded-xl bg-red-600 py-3 font-bold hover:bg-red-700"
              >
                Delete
              </button>

            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}