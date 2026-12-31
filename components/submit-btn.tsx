export default function SubmitBtn({ disabled }: { disabled?: boolean }) {
  return (
    <button type="submit" disabled={disabled} className="btn-primary w-full disabled:opacity-70 sm:w-52">
      {disabled ? (
        <>
          <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" aria-hidden="true" />
          Sending…
        </>
      ) : (
        "Send message"
      )}
    </button>
  );
}
