# Part 1: ERD (Musicana)

Entities and attributes
- Musician: MusicianID (PK), Name, Address (Street, City - composite), Phone
- Instrument: InstrumentName (PK), MusicalKey
- Album: AlbumID (PK), Title (unique), CopyrightDate
- Song: Title (PK), Author

Relationships
- Plays: Musician (M) --- (N) Instrument
- Performs: Musician (M) --- (N) Song (song has at least one musician)
- Contains: Album (1) --- (N) Song (a song belongs to only one album)
- Produces: Musician (1) --- (N) Album (every album has exactly one producer)

For drawing in draw.io: rectangles for the 4 entities, diamonds for the 4 relationships,
Address as a composite oval (Street, City), Album-Produces total participation (double line).

```mermaid
erDiagram
    MUSICIAN ||--o{ ALBUM : produces
    ALBUM ||--o{ SONG : contains
    MUSICIAN }o--o{ INSTRUMENT : plays
    MUSICIAN }o--o{ SONG : performs
    MUSICIAN {
        int MusicianID PK
        string Name
        string Street
        string City
        string Phone
    }
    INSTRUMENT {
        string InstrumentName PK
        string MusicalKey
    }
    ALBUM {
        int AlbumID PK
        string Title
        date CopyrightDate
        int ProducerID FK
    }
    SONG {
        string Title PK
        string Author
        int AlbumID FK
    }
```

# Part 2: Mapping of the given ERD

- User(id PK, firstName, lastName, email UNIQUE, password, role)
- User_Phone(user_id FK -> User.id, phone) PK(user_id, phone)   (phone is multivalued)
- Product(id PK, name, price, stock, isDeleted, user_id FK -> User.id)   (1:N, FK on the N side)

userName is a composite attribute so it is stored as firstName + lastName.

```sql
CREATE TABLE User (
  id INT AUTO_INCREMENT PRIMARY KEY,
  firstName VARCHAR(50) NOT NULL,
  lastName VARCHAR(50) NOT NULL,
  email VARCHAR(100) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  role VARCHAR(20)
);

CREATE TABLE User_Phone (
  user_id INT NOT NULL,
  phone VARCHAR(20) NOT NULL,
  PRIMARY KEY (user_id, phone),
  FOREIGN KEY (user_id) REFERENCES User(id) ON DELETE CASCADE
);

CREATE TABLE Product (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  price DECIMAL(10,2),
  stock INT,
  isDeleted BOOLEAN DEFAULT FALSE,
  user_id INT NOT NULL,
  FOREIGN KEY (user_id) REFERENCES User(id)
);
```
