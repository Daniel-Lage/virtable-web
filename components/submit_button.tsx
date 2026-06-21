export function SubmitButton({ title }: { title: string }) {
  <input
    type="submit"
    className="cursor-pointer rounded-md border border-[#00c950] p-2 text-center text-[#00c950] hover:bg-[#00c950]/10"
    value={title}
  />;
}
