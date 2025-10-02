import { useParams } from 'react-router-dom';

import { useDetails } from '../features/details/use-details';
import { useRef } from 'react';

export const DetailsPage = () => {
  const { id } = useParams();
  const refToast = useRef(null);

  const { qty, setQty, status, error, handleAddBasket, handleAddBasketOneClick, lamp } = useDetails(id, refToast);

  return (
    <>
      {error && <h2>Can`t fetch data</h2>}
      {status === 'loading' && <div className='loader'></div>}
      {status === 'received' && (
        <>
          <div className="detailsContainer" >
            <img src={lamp.img} alt='lamp' className='detailsContainer__img' />
            <div className='detailsContainer__spec'>
              <h1 className='detailsContainer__spec--title'>{lamp.title}</h1>
              <div className="detailsContainer__spec--brand z-depth-1">{lamp.brand}</div>
              <div className="detailsContainer__spec--brand z-depth-1">{lamp.category}</div>
              <h2 className='detailsContainer__spec--text'>Характеристики:</h2>
              <div className="detailsContainer__spec--list">
                {lamp.specs.map((spec) => <>
                  <div className='detailsContainer__spec--p grey-text text-darken-3' key={spec.name}>{spec.name} <div className='detailsContainer__spec--block'></div></div><p className='detailsContainer__spec--p'>{spec.value}</p></>
                )}
              </div>
              <h2 className='detailsContainer__spec--text'>Описание:</h2>
              <p className='detailsContainer__spec--p'>{lamp.description}</p>
            </div>
            <div className='detailsContainer__addBasket z-depth-2'>
              <p className='detailsContainer__addBasket--price'>Цена: {lamp.price * qty} руб.</p>
              <div className='detailsContainer__addBasket--div'>
                <div className='btn white grey-text text-darken-4 btnLess' onClick={() => qty === 1 ? 1 : setQty(qty - 1)}>-</div>
                <div className='detailsContainer__addBasket--num'>{qty}</div>
                <div className='btn white grey-text text-darken-4 btnAdd' onClick={() => setQty(qty + 1)}>+</div>
                <div className='btn white grey-text text-darken-4 btnBuy' onClick={() => handleAddBasket(lamp.id, qty)}>Купить</div>
              </div>
              <div className='btn white grey-text text-darken-4 btnBuyOne' onClick={() => handleAddBasketOneClick(lamp.id, qty)}>
                Купить в 1 клик
              </div>
              <div className="detailsContainer__addBasket--stock">
                <img src='../images/icon_box.svg' alt='box' width='18px' />
                <p className='detailsContainer__addBasket--box grey-text text-darken-3'>на складе: {lamp.stockQuantity} шт.</p>
              </div>
            </div>
          </div>
          <div className="basket__toast" ref={refToast}>Товар добавлен в корзину</div>
        </>)}
    </>
  );
};
