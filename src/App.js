import React, { useState } from "react";
import "./App.css";

const App = () => {
  const [es6Output, setEs6Output] = useState("");
  const [domDemoText, setDomDemoText] = useState("Teks ini akan diubah.");
  const [demoList, setDemoList] = useState(["Item 1", "Item 2"]);
  const [apiData, setApiData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [demoTextStyle, setDemoTextStyle] = useState({});

  // ES6 Examples
  const runES6Examples = async () => {
    setEs6Output("");

    // Arrow Functions
    const multiply = (a, b) => a * b;
    setEs6Output(
      (prev) =>
        prev +
        `<p class="text-sm font-medium text-gray-700 mb-2">Arrow Function: 5 × 3 = ${multiply(
          5,
          3
        )}</p>`
    );

    // Destructuring
    const person = { name: "John", age: 30, city: "Jakarta" };
    const { name, age } = person;
    setEs6Output(
      (prev) =>
        prev +
        `<p class="text-sm font-medium text-gray-700 mb-2">Destructuring: Name = ${name}, Age = ${age}</p>`
    );

    // Async/Await
    try {
      const response = await fetch(
        "https://jsonplaceholder.typicode.com/users/1"
      );
      const data = await response.json();
      setEs6Output(
        (prev) =>
          prev +
          `<p class="text-sm font-medium text-gray-700">Async/Await: User = ${data.name}, Email = ${data.email}</p>`
      );
    } catch (error) {
      setEs6Output(
        (prev) =>
          prev + `<p class="text-sm text-red-500">Error: ${error.message}</p>`
      );
    }
  };

  // DOM Manipulation Examples
  const handleChangeText = () => {
    setDomDemoText("Teks telah diubah!");
  };

  const handleChangeColor = () => {
    setDemoTextStyle({
      color: "white",
      backgroundColor: "#e74c3c",
      padding: "10px",
      borderRadius: "5px",
    });
  };

  const handleResetColor = () => {
    setDemoTextStyle({});
  };

  const handleAddItem = () => {
    setDemoList((prev) => [...prev, `Item ${prev.length + 1}`]);
  };

  // API Example
  const fetchUsers = async () => {
    setLoading(true);
    setApiData([]);

    try {
      const response = await fetch(
        "https://jsonplaceholder.typicode.com/users"
      );
      if (!response.ok) throw new Error("Network response was not ok");
      const data = await response.json();
      setApiData(data);
    } catch (error) {
      setApiData([{ error: error.message }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-gradient-to-r from-blue-500 to-green-500 text-white text-center py-8 px-4 mb-6">
        <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold mb-2">
          Konsep Dasar Frontend yang WAJIB Dikuasai
        </h1>
        <p className="text-blue-100 text-sm md:text-base">
          Panduan lengkap untuk persiapan interview Frontend Engineer
        </p>
      </header>

      <div className="max-w-4xl mx-auto px-4 space-y-6">
        {/* ES6+ Card */}
        <ES6Card runES6Examples={runES6Examples} es6Output={es6Output} />

        {/* DOM Manipulation Card */}
        <DOMCard
          domDemoText={domDemoText}
          demoList={demoList}
          demoTextStyle={demoTextStyle}
          handleChangeText={handleChangeText}
          handleChangeColor={handleChangeColor}
          handleResetColor={handleResetColor}
          handleAddItem={handleAddItem}
        />

        {/* CSS Layout Card */}
        <CSSLayoutCard />

        {/* HTTP/APIs Card */}
        <APICard fetchUsers={fetchUsers} apiData={apiData} loading={loading} />
      </div>
    </div>
  );
};

// ES6+ Component
const ES6Card = ({ runES6Examples, es6Output }) => (
  <div className="bg-white rounded-lg shadow-md p-6 animate-slide-up">
    <h2 className="text-xl font-semibold text-gray-800 mb-4 border-b-2 border-gray-200 pb-2">
      JavaScript Modern: ES6+ Features
    </h2>

    <div className="space-y-6">
      <CodeExample
        title="Arrow Functions"
        description="Fungsi panah memberikan sintaks yang lebih ringkas dan mengikat this secara leksikal."
        code={`
          // Fungsi tradisional
          function multiply(a, b) {
              return a * b;
          }
          
          // Arrow function
          const multiply = (a, b) => a * b;
          
          // Contoh penggunaan
          console.log(multiply(5, 3)); // Output: 15
        `}
      />

      <CodeExample
        title="Destructuring"
        description="Memudahkan ekstraksi nilai dari array atau objek."
        code={`
          // Destructuring objek
          const person = { name: 'John', age: 30, city: 'Jakarta' };
          const { name, age } = person;
          console.log(name); // Output: John
          
          // Destructuring array
          const numbers = [1, 2, 3, 4, 5];
          const [first, second] = numbers;
          console.log(first); // Output: 1
        `}
      />

      <CodeExample
        title="Promises & Async/Await"
        description="Menangani operasi asynchronous dengan lebih elegan."
        code={`
          // Menggunakan Promise
          fetch('https://jsonplaceholder.typicode.com/users')
              .then(response => response.json())
              .then(data => console.log(data))
              .catch(error => console.error('Error:', error));
          
          // Menggunakan Async/Await
          async function getUsers() {
              try {
                  const response = await fetch('https://jsonplaceholder.typicode.com/users');
                  const data = await response.json();
                  console.log(data);
              } catch (error) {
                  console.error('Error:', error);
              }
          }
        `}
      />

      <div className="flex flex-col sm:flex-row gap-3 mt-4">
        <button
          onClick={runES6Examples}
          className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-2 rounded-md text-sm font-medium transition-colors flex-1 sm:flex-none">
          Jalankan Contoh ES6
        </button>
      </div>

      {es6Output && (
        <div
          className="mt-4 p-4 bg-blue-50 border border-blue-200 rounded-md animate-fade-in"
          dangerouslySetInnerHTML={{ __html: es6Output }}
        />
      )}
    </div>
  </div>
);

// DOM Manipulation Component
const DOMCard = ({
  domDemoText,
  demoList,
  demoTextStyle,
  handleChangeText,
  handleChangeColor,
  handleResetColor,
  handleAddItem,
}) => (
  <div className="bg-white rounded-lg shadow-md p-6 animate-slide-up">
    <h2 className="text-xl font-semibold text-gray-800 mb-4 border-b-2 border-gray-200 pb-2">
      DOM Manipulation
    </h2>

    <div className="space-y-6">
      <CodeExample
        title="Seleksi Elemen"
        code={`
          // Seleksi elemen
          const header = document.getElementById('header');
          const buttons = document.getElementsByClassName('btn');
          const firstParagraph = document.querySelector('p');
          const allParagraphs = document.querySelectorAll('p');
        `}
      />

      <CodeExample
        title="Manipulasi Konten & Styles"
        code={`
          // Mengubah konten
          element.textContent = 'Teks baru';
          element.innerHTML = '<strong>Teks tebal</strong>';
          
          // Mengubah styles
          element.style.color = 'red';
          element.style.backgroundColor = '#f0f0f0';
          
          // Menambah/menghapus class
          element.classList.add('active');
          element.classList.remove('inactive');
          element.classList.toggle('hidden');
        `}
      />

      <CodeExample
        title="Event Handling"
        code={`
          // Menambah event listener
          button.addEventListener('click', function(event) {
              console.log('Button diklik!');
              event.preventDefault();
          });
          
          // Event delegation
          document.getElementById('list').addEventListener('click', function(event) {
              if (event.target.classList.contains('item')) {
                  console.log('Item diklik:', event.target.textContent);
              }
          });
        `}
      />

      <div className="flex flex-col sm:flex-row gap-3 mt-4">
        <button
          onClick={handleChangeText}
          className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-2 rounded-md text-sm font-medium transition-colors flex-1 sm:flex-none">
          Ubah Teks
        </button>
        <button
          onClick={handleChangeColor}
          className="bg-green-500 hover:bg-green-600 text-white px-6 py-2 rounded-md text-sm font-medium transition-colors flex-1 sm:flex-none">
          Ubah Warna
        </button>
        <button
          onClick={handleResetColor}
          className="bg-gray-500 hover:bg-gray-600 text-white px-6 py-2 rounded-md text-sm font-medium transition-colors flex-1 sm:flex-none">
          Reset
        </button>
        <button
          onClick={handleAddItem}
          className="bg-purple-500 hover:bg-purple-600 text-white px-6 py-2 rounded-md text-sm font-medium transition-colors flex-1 sm:flex-none">
          Tambah Item
        </button>
      </div>

      <div className="mt-6 p-4 bg-gray-50 rounded-lg border">
        <div className="mb-4">
          <p
            className="text-gray-700 mb-2 p-2 border rounded transition-all duration-300"
            style={demoTextStyle}>
            {domDemoText}
          </p>
        </div>
        <div>
          <h4 className="font-medium text-gray-800 mb-2">Demo List:</h4>
          <ul className="space-y-1 max-w-md">
            {demoList.map((item, index) => (
              <li key={index} className="text-sm text-gray-600 ml-4 list-disc">
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  </div>
);

// CSS Layout Component
const CSSLayoutCard = () => (
  <div className="bg-white rounded-lg shadow-md p-6 animate-slide-up">
    <h2 className="text-xl font-semibold text-gray-800 mb-4 border-b-2 border-gray-200 pb-2">
      CSS Layout: Flexbox & Grid
    </h2>

    <div className="space-y-6">
      {/* Flexbox */}
      <div>
        <h3 className="text-lg font-medium text-green-600 mb-3">Flexbox</h3>
        <p className="text-gray-600 mb-4 text-sm">
          Layout satu dimensi untuk mendistribusikan ruang secara efisien.
        </p>
        <CodeExample
          code={`
            .container {
                display: flex;
                justify-content: space-between;
                align-items: center;
                flex-wrap: wrap;
            }
            
            .item {
                flex: 1 0 200px;
                margin: 10px;
            }
          `}
        />

        <div className="flex flex-col sm:flex-row gap-2 mb-4 p-4 bg-blue-50 rounded">
          <div className="bg-blue-500 text-white p-3 text-center rounded-md flex-1 min-w-[120px]">
            Flex Item 1
          </div>
          <div className="bg-blue-500 text-white p-3 text-center rounded-md flex-1 min-w-[120px]">
            Flex Item 2
          </div>
          <div className="bg-blue-500 text-white p-3 text-center rounded-md flex-1 min-w-[120px]">
            Flex Item 3
          </div>
        </div>
      </div>

      {/* CSS Grid */}
      <div>
        <h3 className="text-lg font-medium text-green-600 mb-3">CSS Grid</h3>
        <p className="text-gray-600 mb-4 text-sm">
          Layout dua dimensi untuk membuat desain yang kompleks.
        </p>
        <CodeExample
          code={`
            .container {
                display: grid;
                grid-template-columns: repeat(3, 1fr);
                gap: 20px;
                grid-template-rows: auto;
            }
            
            .item {
                grid-column: span 1;
                grid-row: span 1;
            }
          `}
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 p-4 bg-green-50 rounded">
          {[
            "Grid Item 1",
            "Grid Item 2",
            "Grid Item 3",
            "Grid Item 4",
            "Grid Item 5",
            "Grid Item 6",
          ].map((item, index) => (
            <div
              key={index}
              className="bg-green-500 text-white p-3 text-center rounded-md">
              {item}
            </div>
          ))}
        </div>
      </div>

      {/* Positioning */}
      <CodeExample
        title="CSS Positioning"
        code={`
          .relative {
              position: relative;
              top: 10px;
              left: 20px;
          }
          
          .absolute {
              position: absolute;
              top: 0;
              right: 0;
          }
          
          .fixed {
              position: fixed;
              bottom: 20px;
              right: 20px;
          }
          
          .sticky {
              position: sticky;
              top: 0;
          }
        `}
      />
    </div>
  </div>
);

// API Card Component
const APICard = ({ fetchUsers, apiData, loading }) => (
  <div className="bg-white rounded-lg shadow-md p-6 animate-slide-up">
    <h2 className="text-xl font-semibold text-gray-800 mb-4 border-b-2 border-gray-200 pb-2">
      HTTP/APIs
    </h2>

    <div className="space-y-6">
      <CodeExample
        title="RESTful APIs"
        description="Architectural style untuk designing networked applications."
        code={`
          // HTTP Methods
          GET    /users        // Mengambil daftar user
          GET    /users/1      // Mengambil user dengan id 1
          POST   /users        // Membuat user baru
          PUT    /users/1      // Mengupdate seluruh data user id 1
          PATCH  /users/1      // Mengupdate sebagian data user id 1
          DELETE /users/1      // Menghapus user id 1
        `}
      />

      <CodeExample
        title="Status Codes"
        code={`
          // 2xx: Success
          200 OK
          201 Created
          204 No Content
          
          // 3xx: Redirection
          301 Moved Permanently
          304 Not Modified
          
          // 4xx: Client Errors
          400 Bad Request
          401 Unauthorized
          403 Forbidden
          404 Not Found
          
          // 5xx: Server Errors
          500 Internal Server Error
          503 Service Unavailable
        `}
      />

      <CodeExample
        title="Authentication Methods"
        code={`
          // 1. API Keys
          // Header: X-API-Key: your-api-key
          
          // 2. JWT (JSON Web Tokens)
          // Header: Authorization: Bearer your-jwt-token
          
          // 3. OAuth 2.0
          // Proses yang lebih kompleks dengan access token dan refresh token
        `}
      />

      <CodeExample
        title="Fetch API Example"
        code={`
          // GET request
          fetch('https://jsonplaceholder.typicode.com/users')
              .then(response => {
                  if (!response.ok) {
                      throw new Error('Network response was not ok');
                  }
                  return response.json();
              })
              .then(data => console.log(data))
              .catch(error => console.error('Error:', error));
        `}
      />

      <div className="flex flex-col sm:flex-row gap-3 mt-4">
        <button
          onClick={fetchUsers}
          disabled={loading}
          className="bg-indigo-500 hover:bg-indigo-600 disabled:bg-gray-400 text-white px-6 py-2 rounded-md text-sm font-medium transition-colors flex-1 sm:flex-none">
          {loading ? "Memuat..." : "Ambil Data Pengguna"}
        </button>
      </div>

      {apiData.length > 0 && !loading && (
        <div className="mt-6 animate-fade-in">
          <h3 className="text-lg font-semibold text-gray-800 mb-3">
            Daftar Pengguna:
          </h3>
          <div className="space-y-3 max-h-96 overflow-y-auto">
            {apiData.map((user, index) =>
              user.error ? (
                <div
                  key={index}
                  className="p-4 bg-red-50 border border-red-200 rounded-md text-red-700">
                  Error: {user.error}
                </div>
              ) : (
                <div
                  key={user.id}
                  className="p-4 border border-gray-200 rounded-md bg-white hover:shadow-sm transition-shadow">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="flex-1">
                      <strong className="text-gray-800 block text-sm">
                        {user.name}
                      </strong>
                      <span className="text-xs text-gray-600">
                        {user.email}
                      </span>
                    </div>
                    <div className="flex-shrink-0">
                      <span className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded">
                        {user.company.name}
                      </span>
                    </div>
                  </div>
                </div>
              )
            )}
          </div>
        </div>
      )}
    </div>
  </div>
);

// Reusable Code Example Component
const CodeExample = ({ title, description, code }) => (
  <div className="bg-gray-50 border-l-4 border-blue-500 p-4 rounded-r">
    {title && (
      <h3 className="text-lg font-medium text-green-600 mb-2">{title}</h3>
    )}
    {description && <p className="text-gray-600 mb-3 text-sm">{description}</p>}
    <pre className="bg-gray-900 text-white p-3 rounded text-sm overflow-x-auto font-mono">
      <code>{code}</code>
    </pre>
  </div>
);

export default App;
