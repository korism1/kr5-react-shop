import WrongLocationOutlined from '@mui/icons-material/WrongLocationOutlined';
import { EmptyState, PageTitle } from '../components/PageContent.jsx';

export default function NotFoundPage() {
  return (
    <div className="container standard-page">
      <PageTitle title="Ошибка 404" />
      <EmptyState
        icon={<WrongLocationOutlined />}
        title="Страница не найдена"
        description="Проверьте адрес или вернитесь на главную."
        to="/"
        action="На главную"
      />
    </div>
  );
}
