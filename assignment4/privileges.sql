CREATE USER IF NOT EXISTS 'store_manager'@'localhost' IDENTIFIED BY 'Manager@123';

-- 14
GRANT SELECT, INSERT, UPDATE ON store_db.* TO 'store_manager'@'localhost';

-- 15
REVOKE UPDATE ON store_db.* FROM 'store_manager'@'localhost';

-- 16
GRANT DELETE ON store_db.Sales TO 'store_manager'@'localhost';

FLUSH PRIVILEGES;

SHOW GRANTS FOR 'store_manager'@'localhost';
