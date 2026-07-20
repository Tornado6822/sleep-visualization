import { Card } from "react-bootstrap";
import { useTranslation } from "react-i18next";

export default function InfoCard({ title, value }) {
  const { t, i18n } = useTranslation();
  return (
    <Card className="h-100 shadow-sm">
      <Card.Body>
        <Card.Subtitle className="text-muted mb-1">{t(title)}</Card.Subtitle>
        <Card.Title as="h3">{t(value)}</Card.Title>
      </Card.Body>
    </Card>
  );
}
