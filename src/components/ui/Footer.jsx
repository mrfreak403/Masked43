function Footer({ children }) {
  return (
    <footer className="bg-indigo-700 text-center pt-3 pb-2 text-indigo-50 text-xs sm:text-base w-full capitalize fixed bottom-0 dark:bg-zinc-800 dark:border-t-2 dark:border-t-indigo-700">
      {children}
    </footer>
  );
}

export default Footer;
