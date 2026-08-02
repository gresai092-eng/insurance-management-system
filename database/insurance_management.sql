CREATE DATABASE insurance_management
 CHARACTER SET utf8mb4
 COLLATE utf8mb4_unicode_ci;

  USE insurance_management;
  CREATE TABLE roles (
    id INT AUTO_INCREMENT PRIMARY KEY,
     name VARCHAR(50) NOT NULL UNIQUE,
     created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
  );
  CREATE TABLE users(
     id INT AUTO_INCREMENT PRIMARY KEY,
     role_id INT NOT NULL,
     full_name VARCHAR(100) NOT NULL,
     email VARCHAR(150) NOT NULL UNIQUE,
     password_hash VARCHAR(255) NOT NULL,
     is_active BOOLEAN DEFAULT TRUE,
     created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
     updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
     CONSTRAINT fk_users_role
     FOREIGN KEY (role_id) REFERENCES roles(id)
     );

      CREATE TABLE refresh_tokens (
     id INT AUTO_INCREMENT PRIMARY KEY,
     user_id INT NOT NULL,
     token_hash VARCHAR(255) NOT NULL,
     expires_at DATETIME NOT NULL,
     revoked_at DATETIME NULL,
     created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      CONSTRAINT fk_refresh_tokens_user
     FOREIGN KEY (user_id) REFERENCES users(id)
     );

     CREATE TABLE clients (
     id INT AUTO_INCREMENT PRIMARY KEY,
     first_name VARCHAR(100) NOT NULL,
     last_name VARCHAR(100) NOT NULL,
     email VARCHAR(150) NOT NULL UNIQUE,
     phone VARCHAR(30),
     personal_number VARCHAR(50) NOT NULL UNIQUE,
     address VARCHAR(255),
     city VARCHAR(100),
     created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
     updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
     );

      CREATE TABLE insurance_types (
     id INT AUTO_INCREMENT PRIMARY KEY,
     name VARCHAR(100) NOT NULL UNIQUE,
     description TEXT,
     base_price DECIMAL(10,2) NOT NULL,
     is_active BOOLEAN DEFAULT TRUE,
     created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
     updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
     );

      CREATE TABLE policies (
     id INT AUTO_INCREMENT PRIMARY KEY,
     client_id INT NOT NULL,
     insurance_type_id INT NOT NULL,
     policy_number VARCHAR(50) NOT NULL UNIQUE,
     start_date DATE NOT NULL,
     end_date DATE NOT NULL,
     premium_amount DECIMAL(10,2) NOT NULL,
     coverage_amount DECIMAL(12,2) NOT NULL,
     status VARCHAR(30) NOT NULL,
     created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
     CONSTRAINT fk_policies_client
     FOREIGN KEY (client_id) REFERENCES clients(id),
      CONSTRAINT fk_policies_insurance_type
     FOREIGN KEY (insurance_type_id) REFERENCES insurance_types(id)
     );

     CREATE TABLE claims (
     id INT AUTO_INCREMENT PRIMARY KEY,
     policy_id INT NOT NULL,
     claim_number VARCHAR(50) NOT NULL UNIQUE,
     claim_date DATE NOT NULL,
     description TEXT,
     requested_amount DECIMAL(10,2) NOT NULL,
     approved_amount DECIMAL(10,2),
     status VARCHAR(30) NOT NULL,
     created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
     CONSTRAINT fk_claims_policy
     FOREIGN KEY (policy_id) REFERENCES policies(id)
     );

      CREATE TABLE payments (
     id INT AUTO_INCREMENT PRIMARY KEY,
     policy_id INT NOT NULL,
     payment_date DATE NOT NULL,
     amount DECIMAL(10,2) NOT NULL,
     method VARCHAR(50) NOT NULL,
     status VARCHAR(30) NOT NULL,
     reference_number VARCHAR(100) NOT NULL UNIQUE,
     created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
     updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
      CONSTRAINT fk_payments_policy
     FOREIGN KEY (policy_id) REFERENCES policies(id)
     );

     INSERT INTO roles (name)
     VALUES
     ('admin'),
     ('agent');


      INSERT INTO users (role_id, full_name, email, password_hash)
     VALUES
       (1, 'Arta Berisha', 'arta@example.com', 'hashed_password_admin'),
      (2, 'Blerim Krasniqi', 'blerim@example.com', 'hashed_password_agent'); 


      INSERT INTO refresh_tokens (user_id, token_hash, expires_at)
     VALUES
     (1, 'token_hash_arta_123', '2026-08-25 15:00:00'),
     (2, 'token_hash_blerim_456', '2026-08-25 15:00:00');


     INSERT INTO clients (first_name, last_name, email, phone, personal_number, address, city)
     VALUES
     ('Elira', 'Gashi', 'elira.gashi@example.com', '+38344111222', '1000000001', 'Rruga Nene Tereze, nr. 25', 'Prishtine'),
     ('Dren', 'Hoxha', 'dren.hoxha@example.com', '+38345333444', '1000000002', 'Rruga B, nr. 5', 'Prizren'); 

     

      INSERT INTO insurance_types (name, description, base_price)
     VALUES
     ('Sigurim Automjeti', 'Mbulon demet nga aksidentet dhe demet materiale te automjetit.', 120.00),
     ('Sigurim Shendetesor', 'Mbulon nje pjese te shpenzimeve mjekesore.', 80.00); 

    ;

     INSERT INTO policies (client_id, insurance_type_id, policy_number, start_date, end_date, premium_amount, coverage_amount, status)
     VALUES
     (1, 1, 'POL-2026-001', '2026-07-25', '2027-07-24', 120.00, 10000.00, 'active'),
     (2, 2, 'POL-2026-002', '2026-07-25', '2027-07-24', 80.00, 5000.00, 'active'); 


      INSERT INTO claims (policy_id, claim_number, claim_date, description, requested_amount, approved_amount, status)
     VALUES
     (1, 'CLM-2026-001', '2026-07-25', 'Dem ne automjet pas aksidentit.', 1500.00, NULL, 'pending'),
     (2, 'CLM-2026-002', '2026-07-25', 'Shpenzime per trajtim mjekesor.', 300.00, 250.00, 'approved');



     INSERT INTO payments (policy_id, payment_date, amount, method, status, reference_number)
     VALUES
     (1, '2026-07-25', 120.00, 'bank_transfer', 'paid', 'PAY-2026-001'),
     (2, '2026-07-25', 80.00, 'cash', 'paid', 'PAY-2026-002');





