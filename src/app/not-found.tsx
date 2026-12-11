import { Button } from "@/components/common/Button/Button";
import "./not-found.scss";

export default function NotFound() {
  return (
    <section className="not-found">
      <div className="not-found__container">
        <span className="not-found__code">404</span>
        <h1 className="not-found__title">Page Not Found</h1>
        <p className="not-found__text">
          The page you are looking for may have been moved or does not exist.
          Return to the institutional homepage or explore our campus and news.
        </p>
        <div className="not-found__actions">
          <Button href="/" variant="primary" withArrow>
            Return Home
          </Button>
          <Button href="/contact" variant="outline">
            Contact School Office
          </Button>
        </div>
      </div>
    </section>
  );
}
