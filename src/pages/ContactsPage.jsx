import { Button } from '@mui/material';
import { Link } from 'react-router-dom';
import { PageTitle } from '../components/PageContent.jsx';

export default function ContactsPage() {
  return (
    <div className="container standard-page">
      <PageTitle title="Контакты" />
      <section className="card shadow-sm">
        <div className="card-body">
          <h2 className="h5">Bootstrap Shop</h2>
          <p className="card-text">Оставьте контактные данные и свой вопрос о ноутбуке или заказе в форме заявки.</p>
          <Button component={Link} to="/order" variant="contained">Открыть форму заявки</Button>
        </div>
      </section>
    </div>
  );
}
