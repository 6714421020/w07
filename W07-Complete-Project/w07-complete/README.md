# W07 Complete Project

โปรเจกต์ตัวอย่างตามใบงาน W07: ใช้ SQL Sub Query ดึงสถิติ Opening รายปีจาก MySQL แล้วแสดงเป็นกราฟเส้นด้วย Chart.js

## 1. สิ่งที่ต้องติดตั้ง

- Node.js (แนะนำรุ่น LTS)
- pnpm
- XAMPP หรือ MySQL Server
- Visual Studio Code

## 2. ติดตั้งโปรเจกต์

เปิดโฟลเดอร์ `w07-complete` ใน VS Code แล้วเปิด Terminal:

```bash
pnpm install
```

## 3. สร้างฐานข้อมูล

1. เปิด XAMPP แล้วกด Start ที่ MySQL
2. เปิด phpMyAdmin ที่ `http://localhost/phpmyadmin`
3. เลือกแท็บ Import
4. เลือกไฟล์ `database/w07.sql`
5. กด Import/Go และตรวจสอบว่ามีฐานข้อมูล `w07_db` กับตาราง `topopening`

ไฟล์ SQL นี้สร้างตารางตัวอย่างที่มี `id`, `release_date` และ `opening` หากมีตาราง `topopening` อยู่แล้ว อย่านำเข้าแบบสร้างซ้ำโดยไม่ตรวจสอบข้อมูลเดิมก่อน

## 4. ตั้งค่าการเชื่อมต่อ MySQL

คัดลอกไฟล์ `.env.example` แล้วสร้างไฟล์ใหม่ชื่อ `.env.local` ที่โฟลเดอร์หลักของโปรเจกต์

ค่าตัวอย่างสำหรับ XAMPP:

```env
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=
DB_NAME=w07_db
```

ถ้าตั้งรหัสผ่าน MySQL ไว้ ให้ใส่รหัสผ่านจริงหลัง `DB_PASSWORD=` ห้ามใส่เครื่องหมายอัญประกาศ

## 5. เปิดเว็บไซต์

```bash
pnpm dev
```

เปิดเบราว์เซอร์ที่:

`http://localhost:3000`

ทดสอบ API โดยเปิด:

`http://localhost:3000/api/graph03`

ควรเห็นผลลัพธ์เป็น JSON ที่มี `yr`, `avg_opening`, `max_opening`, `min_opening` และ `overall_avg`

## 6. หลักการของ Sub Query

คำสั่งใน `app/api/graph03/route.ts` ใช้ Sub Query:

```sql
(SELECT ROUND(AVG(opening), 2) FROM topopening) AS overall_avg
```

ส่วนนี้คำนวณค่าเฉลี่ย Opening ของทั้งตาราง แล้วส่งค่าเดียวกันไปกับผลลัพธ์ของแต่ละปี

## 7. ถ้าเกิดปัญหา

- `Access denied`: ตรวจสอบ DB_USER และ DB_PASSWORD
- `ECONNREFUSED`: ตรวจสอบว่า MySQL ใน XAMPP Start แล้ว และพอร์ตถูกต้อง
- `Unknown database`: ตรวจสอบว่า Import `database/w07.sql` แล้ว
- `Table doesn't exist`: ตรวจสอบว่ามีตาราง `topopening` ในฐานข้อมูล `w07_db`
- `Failed to get data`: เปิด `/api/graph03` โดยตรงเพื่อดูข้อผิดพลาดจาก API และดู Terminal ของ Next.js

## หมายเหตุ

ชุดข้อมูลใน `database/w07.sql` เป็นข้อมูลสมมติสำหรับทดสอบการทำงาน ไม่ใช่ข้อมูลจริงจากแหล่งภายนอก หากอาจารย์ให้ใช้ข้อมูลเดิมจาก W05 ให้นำข้อมูลจริงมาใส่ในตาราง `topopening` โดยคงชื่อคอลัมน์ `release_date` และ `opening` ให้ตรงกับ SQL
