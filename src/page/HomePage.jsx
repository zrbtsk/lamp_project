import {PopularList} from "../features/popular/PopularList";

export const HomePage = () => {
  return (
    <>
      <h4 className='order__h text-darken-4'>Популярное</h4>
      <PopularList />
    </>
  );
};
