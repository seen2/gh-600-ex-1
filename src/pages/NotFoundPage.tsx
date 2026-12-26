import { Link } from '../router';
import { Button } from '../components/ui/Button';
import { SectionHeader } from '../components/ui/SectionHeader';

export function NotFoundPage() {
  return (
    <section style={{ padding: '4rem 0' }}>
      <SectionHeader
        eyebrow="404"
        title="Page Not Found"
        subtitle="The page you're looking for doesn't exist or has been moved."
      />
      <Link to="/">
        <Button variant="primary">Back to Home</Button>
      </Link>
    </section>
  );
}
