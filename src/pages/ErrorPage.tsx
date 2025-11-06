import { isRouteErrorResponse, useRouteError, Link } from 'react-router-dom';

export function ErrorPage() {
  const error = useRouteError();
  let title = 'Something went wrong';
  let message = 'An unexpected error occurred.';

  if (isRouteErrorResponse(error)) {
    title = `${error.status} ${error.statusText}`;
    message = error.data || message;
  }

  return (
    <div className="container" style={{ padding: '48px 0' }}>
      <h1>{title}</h1>
      <p>{message}</p>
      <p>
        <Link to="/" className="btn">Go Home</Link>
      </p>
    </div>
  );
}




