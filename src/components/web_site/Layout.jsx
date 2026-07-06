import Navbar from './navbar/navbar'
import Footer from './footer/footer'
import '../../styles/layout.css'

export default function Layout({ children }) {
  return (
    <div className="site-layout">
      <Navbar />
      <main className="site-main">{children}</main>
      <Footer />
    </div>
  )
}



