import './styles/footer.css'
const Footer = () => {
  return (
    <footer className="py-6">
      <div className="container mx-auto px-6">
        <div className="text-center">
          <p>&copy; {new Date().getFullYear()} Carlos Cruzado</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
