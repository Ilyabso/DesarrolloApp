import './Footer.css';

export default function Footer() {
  return (
    <footer className="ftr">
      <div className="ftr__cols">
        <div>
          <h4>Sobre nosotros</h4>
          <a href="#">Misión y visión</a>
        </div>
        <div>
          <h4>Legal</h4>
          <a href="#">Privacidad</a>
          <a href="#">Términos y Condiciones</a>
        </div>
        <div>
          <h4>Soporte</h4>
          <a href="#">Contacto</a>
          <a href="#">Ayuda</a>
        </div>
        <div>
          <h4>Categorías populares</h4>
          <a href="#">Tecnología</a>
          <a href="#">Hogar</a>
        </div>
      </div>
      <div className="ftr__copy">© {new Date().getFullYear()} Tu Tienda</div>
    </footer>
  );
}
