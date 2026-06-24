<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Login Page</title>
    <link
      href="https://stackpath.bootstrapcdn.com/bootstrap/4.5.2/css/bootstrap.min.css"
      rel="stylesheet"
    />
    <style>
      body {
        background-color: #f0f2f5;
        display: flex;
        justify-content: center;
        align-items: center;
        height: 100vh;
        font-size: 1.2rem; /* Increased font size */
      }

      .card {
        border: none;
        border-radius: 1rem;
        box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
        max-width: 400px;
        width: 100%;
        padding: 2rem;
      }

      .card-header {
        background-color: #fff;
        border-bottom: none;
        text-align: center;
        font-size: 2rem; /* Increased font size */
        margin-bottom: 1.5rem;
      }

      .card-body {
        padding: 1.5rem;
      }

      .form-group label {
        font-weight: bold;
      }

      .btn-primary {
        background-color: #007bff;
        border: none;
        transition: background-color 0.3s;
      }

      .btn-primary:hover {
        background-color: #0056b3;
      }

      .btn-secondary {
        background-color: #6c757d;
        border: none;
        transition: background-color 0.3s;
      }

      .btn-secondary:hover {
        background-color: #5a6268;
      }

      .text-center {
        margin-top: 1rem;
        font-size: 1rem; /* Increased font size */
      }
    </style>
  </head>
  <body>
    <div class="card">
      <div class="card-header">
        <h2>Login As Mentor</h2>
      </div>
      <div class="card-body">
        <form method="POST" action="/loginMentor">
          <div class="form-group">
            <label for="email">Email address</label>
            <input
              type="email"
              class="form-control"
              id="email"
              name="email"
              placeholder="Enter email"
            />
          </div>
          <div class="form-group">
            <label for="password">Password</label>
            <input
              type="password"
              class="form-control"
              id="password"
              name="password"
              placeholder="Password"
            />
          </div>
          <button type="submit" class="btn btn-primary btn-block">Login</button>
        </form>
      </div>
    </div>

    <script src="https://code.jquery.com/jquery-3.5.1.slim.min.js"></script>
    <script src="https://cdn.jsdelivr.net/npm/@popperjs/core@2.5.4/dist/umd/popper.min.js"></script>
    <script src="https://stackpath.bootstrapcdn.com/bootstrap/4.5.2/js/bootstrap.min.js"></script>
  </body>
</html>
