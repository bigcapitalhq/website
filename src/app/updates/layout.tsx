export default function UpdatesLayout({
  children,
}: LayoutProps<"/updates">) {
  return (
    <main
      id="main-content"
      tabIndex={-1}
      className="flex flex-1 flex-col focus:outline-none"
    >
      {children}
    </main>
  );
}
