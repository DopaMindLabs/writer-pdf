export const Attach = ({ set }: { readonly set: (file?: File) => void }) => (
  <label>
    Attach PDF
    <input
      type="file"
      accept=".pdf"
      onChange={(e) => {
        set(e.target.files?.[0]);
      }}
    />
  </label>
);
