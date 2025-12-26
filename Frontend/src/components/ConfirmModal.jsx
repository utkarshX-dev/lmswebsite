function ConfirmModal({
  open,
  title,
  description,
  confirmText = "Confirm",
  cancelText = "Cancel",
  loading = false,
  onConfirm,
  onClose,
}) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
      <div className="bg-white rounded-lg w-[90%] max-w-md p-6">
        <h2 className="text-xl font-semibold mb-2">
          {title}
        </h2>

        {description && (
          <p className="text-gray-700 mb-6">
            {description}
          </p>
        )}

        <div className="flex justify-end gap-3">
          <button
            className="px-4 py-2 border rounded-md"
            onClick={onClose}
            disabled={loading}
          >
            {cancelText}
          </button>

          <button
            className="px-4 py-2 bg-red-600 text-white rounded-md"
            onClick={onConfirm}
            disabled={loading}
          >
            {loading ? "Please wait..." : confirmText}
          </button>
        </div>
      </div>
    </div>
  );
}

export default ConfirmModal;
