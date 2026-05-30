export default function Footer() {
  return (
    <footer className="mt-12 border-t border-gray-200 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 text-xs text-ink-muted flex flex-col sm:flex-row gap-2 sm:gap-4 justify-between">
        <p>
          UI replica built for SDE assignment. Not affiliated with Internshala.
        </p>
        <p>
          Data source:{' '}
          <a className="text-brand hover:underline" href="https://internshala.com/hiring/search" target="_blank" rel="noreferrer">
            internshala.com/hiring/search
          </a>
        </p>
      </div>
    </footer>
  );
}
