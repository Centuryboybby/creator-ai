"use client";

import { motion } from "framer-motion";
import toast from "react-hot-toast";

type Caption = {
  id: string;
  caption: string;
};

type Props = {
  captions: Caption[];
  onDelete: (id: string) => void;
};

export default function RecentActivity({
  captions,
  onDelete,
}: Props) {
  const copyCaption = async (text: string) => {
    await navigator.clipboard.writeText(text);
    toast.success("Copied!");
  };

  return (
    <section className="mt-16">

      <h2 className="mb-6 text-3xl font-bold">
        🕒 Recent Activity
      </h2>

      {captions.length === 0 ? (

        <div className="rounded-3xl border border-dashed border-gray-700 p-12 text-center">

          <div className="text-6xl">
            🚀
          </div>

          <h3 className="mt-4 text-2xl font-bold">
            No captions yet
          </h3>

          <p className="mt-2 text-gray-400">
            Generate your first AI caption to see it here.
          </p>

        </div>

      ) : (

        <div className="space-y-5">

          {captions.map((item, index) => (

            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl"
            >

              <p className="whitespace-pre-wrap leading-7 text-gray-300">
                {item.caption}
              </p>

              <div className="mt-6 flex gap-3">

                <button
                  onClick={() => copyCaption(item.caption)}
                  className="rounded-xl bg-blue-600 px-5 py-2 font-medium hover:bg-blue-500"
                >
                  📋 Copy
                </button>

                <button
                  onClick={() => onDelete(item.id)}
                  className="rounded-xl bg-red-600 px-5 py-2 font-medium hover:bg-red-500"
                >
                  🗑 Delete
                </button>

              </div>

            </motion.div>

          ))}

        </div>

      )}

    </section>
  );
}