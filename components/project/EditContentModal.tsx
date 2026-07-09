type Props = {
  open: boolean;
  content: string;
  saving: boolean;
  onChange: (value: string) => void;
  onClose: () => void;
  onSave: () => void;
};

export default function EditContentModal({
  open,
  content,
  saving,
  onChange,
  onClose,
  onSave,
}: Props) {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm"
      onClick={onClose}
    >

      <div
        className="w-full max-w-2xl rounded-3xl bg-[#161b22] p-8 shadow-2xl"
        onClick={(event) => event.stopPropagation()}
      >

        <h2 className="mb-6 text-2xl font-bold">
          ✏️ Edit Content
        </h2>

        <textarea
          value={content}
          onChange={(e) => onChange(e.target.value)}
          rows={10}
          className="w-full rounded-2xl border border-white/10 bg-[#0d1117] p-4 text-white outline-none focus:border-blue-500"
        />

        <div className="mt-6 flex justify-end gap-3">

          <button
            onClick={onClose}
            className="rounded-xl bg-gray-700 px-5 py-3 hover:bg-gray-600"
          >
            Cancel
          </button>

          <button
            onClick={onSave}
            disabled={saving}
            className="rounded-xl bg-blue-600 px-5 py-3 hover:bg-blue-700 disabled:opacity-50"
          >
            {saving ? "Saving..." : "Save Changes"}
          </button>

        </div>

      </div>

    </div>
  );
}