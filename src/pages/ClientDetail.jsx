import { useParams } from "react-router";

export default function ClientDetail() {
  return (
    <div className="page">
      <h1>Client Detail</h1>
      <p>This is the client detail page for client ID: {useParams().id}</p>
    </div>
  );
}
