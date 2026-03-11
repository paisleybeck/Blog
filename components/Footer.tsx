export default function Footer() {
  return (
    <footer className="border-t border-gray-200 mt-16">
      <div className="max-w-2xl mx-auto px-4 py-8 flex items-center justify-between text-sm text-gray-500">
        <span>&copy; {new Date().getFullYear()} My Site</span>
        <div className="flex gap-4">
          <a href="#" className="hover:text-gray-900 transition-colors">GitHub</a>
          <a href="#" className="hover:text-gray-900 transition-colors">LinkedIn</a>
        </div>
      </div>
    </footer>
  )
}
