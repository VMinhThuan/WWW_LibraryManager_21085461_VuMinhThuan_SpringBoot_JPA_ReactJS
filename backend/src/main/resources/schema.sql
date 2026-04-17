-- Keep schema aligned with assignment definition for table `books`.
-- Some local databases still contain an old `price` column that breaks inserts.
SET @drop_price_sql = (
    SELECT IF(
        EXISTS (
            SELECT 1
            FROM INFORMATION_SCHEMA.COLUMNS
            WHERE TABLE_SCHEMA = DATABASE()
              AND TABLE_NAME = 'books'
              AND COLUMN_NAME = 'price'
        ),
        'ALTER TABLE books DROP COLUMN price',
        'SELECT 1'
    )
);

PREPARE stmt FROM @drop_price_sql;
EXECUTE stmt;
DEALLOCATE PREPARE stmt;
