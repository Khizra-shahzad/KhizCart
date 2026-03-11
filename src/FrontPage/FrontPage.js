import './FrontPage.css';

const FrontPage = ({ toggle }) => {
  return (
    <div className='front-page-container'>
      <div className='main-content'>
        <h1 className='main-heading'>HELLO!</h1>
        <p className='welcome-text'>Welcome To Our Store</p>

        <button onClick={toggle} className='cta-button'>
          Start Shopping?
        </button>

        <p className='happy-shopping'>Happy Shopping!</p>
      </div>

      <div className='advertisement-section'>
        <p>Advertisement</p>
      </div>
    </div>
  );
};

export default FrontPage;
