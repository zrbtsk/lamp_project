
import { useRef } from 'react';
import { Link } from 'react-router-dom'

export const Footer = () => {

  const listRefs = useRef([]);

  const activeLink = (index) => {
    listRefs.current.forEach((item) => {
      if (item) item.classList.remove('active');
    });
    if (listRefs.current[index]) {
      listRefs.current[index].classList.add('active');
    }
  };

  return (
    <footer>
      <nav className='footer'>
        <ul>
          <li ref={el => listRefs.current[0] = el}
            onClick={() => activeLink(0)}
            className='active'>
            <Link to='/' className='footer__home'>
              <img
                src='../images/footer_home.svg'
                alt='basket'
                width='18px'
                className='footer__home__icon'
              />
              <span className='text'>Главная</span>
            </Link>
          </li>
          <li ref={el => listRefs.current[1] = el}
            onClick={() => activeLink(1)}>
            <Link to='/catalog' className='footer__catalog'>
              <img
                src='../images/icon_catalog.svg'
                alt='basket'
                width='18px'
                className='footer__catalog__icon'
              />
              <span className='text'>Каталог</span>
            </Link>
          </li>
          <li ref={el => listRefs.current[2] = el}
            onClick={() => activeLink(2)}>
            <Link to='/order ' className='footer__order'>
              <img
                src='../images/footer_orders.svg'
                alt='order'
                width='20px'
                className='footer__order__icon'
              />
              <span className='text'>Заказы</span>
            </Link>
          </li>
          <li ref={el => listRefs.current[3] = el}
            onClick={() => activeLink(3)}>
            <Link to='/basket ' className='footer__basket'>
              <img
                src='../images/footer_basket.svg'
                alt='basket'
                width='20px'
              />
              <span className='text'>Корзина</span>
            </Link>
          </li>
          <div className='footer__indicator'></div>
        </ul>
      </nav>
    </footer>
  );
};