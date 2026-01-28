import { NavLink } from 'react-router-dom'

export const Navbaar = () => {

  const routes = [
    { path: '/', element: 'home' },
    { path: '/todologin', element: 'todologin' },
    { path: '/todosign', element: 'todosign' },
    { path: '/counter', element: 'counter' },
    { path: '/todo', element: 'todo' }
  ]
  

  return (
    <>
    <div className='navDiv'>
      {routes.map((el, i) => (
        <NavLink
        to={el.path}
        key={i}
        style={{
          display: 'inline-flex',
          justifyContant: 'space-evenly',
          alignItam: 'center',
          width: '100px',
          margin: '20px'
        }}
        >
          {el.element}
        </NavLink>
      ))}
      </div>
    </>
  );
};
