package com.example.backend.config;

import com.example.backend.book.Book;
import com.example.backend.book.BookRepository;
import com.example.backend.user.Role;
import com.example.backend.user.User;
import com.example.backend.user.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

@Component
public class DataInitializer implements CommandLineRunner {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private BookRepository bookRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) throws Exception {
        // Initialize Users
        if (!userRepository.existsByUsername("user")) {
            userRepository.save(new User("user", passwordEncoder.encode("user123"), Role.ROLE_USER));
        }
        if (!userRepository.existsByUsername("admin")) {
            userRepository.save(new User("admin", passwordEncoder.encode("admin123"), Role.ROLE_ADMIN));
        }

        // Initialize Books if empty or few
        if (bookRepository.count() < 10) {
            // First 4 books
            Book b1 = new Book();
            b1.setTitle("Lập trình Java");
            b1.setAuthor("Nguyễn Văn A");
            b1.setCategory("Công nghệ thông tin");
            b1.setPublisher("NXB Giáo dục");
            b1.setPublishedYear(2022);
            b1.setQuantity(10);
            b1.setPrice(150000.0);
            b1.setLocation("Kệ A1");
            b1.setStatus("Còn sách");
            b1.setImageUrl("https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=500&auto=format");
            bookRepository.save(b1);

            Book b2 = new Book();
            b2.setTitle("Đắc Nhân Tâm");
            b2.setAuthor("Dale Carnegie");
            b2.setCategory("Kỹ năng sống");
            b2.setPublisher("NXB Tổng hợp");
            b2.setPublishedYear(2020);
            b2.setQuantity(5);
            b2.setPrice(86000.0);
            b2.setLocation("Kệ B2");
            b2.setStatus("Còn sách");
            b2.setImageUrl("https://images.unsplash.com/photo-1544716278-e20988c8690e?w=500&auto=format");
            bookRepository.save(b2);

            Book b3 = new Book();
            b3.setTitle("Nhà Giả Kim");
            b3.setAuthor("Paulo Coelho");
            b3.setCategory("Tiểu thuyết");
            b3.setPublisher("NXB Văn học");
            b3.setPublishedYear(2018);
            b3.setQuantity(0);
            b3.setPrice(79000.0);
            b3.setLocation("Kệ C1");
            b3.setStatus("Hết sách");
            b3.setImageUrl("https://images.unsplash.com/photo-1543002588-bfa74002ed7e?w=500&auto=format");
            bookRepository.save(b3);

            Book b4 = new Book();
            b4.setTitle("Clean Code");
            b4.setAuthor("Robert C. Martin");
            b4.setCategory("Công nghệ thông tin");
            b4.setPublisher("Prentice Hall");
            b4.setPublishedYear(2008);
            b4.setQuantity(3);
            b4.setPrice(350000.0);
            b4.setLocation("Kệ A2");
            b4.setStatus("Còn sách");
            b4.setImageUrl("https://images.unsplash.com/photo-1515879212621-c8b8e44a396d?w=500&auto=format");
            bookRepository.save(b4);

            // Generate 25 more books
            String[] titles = {
                "Lập trình Web", "Cơ sở dữ liệu", "Cấu trúc dữ liệu", "Giải thuật", "Mạng máy tính",
                "Hệ điều hành", "Trí tuệ nhân tạo", "Học máy", "Dữ liệu lớn", "Điện toán đám mây",
                "An toàn thông tin", "Phát triển di động", "Thiết kế UI/UX", "Kiểm thử phần mềm", "Quản lý dự án",
                "Kỹ nghệ phần mềm", "Toán rời rạc", "Xác suất thống kê", "Đại số tuyến tính", "Vật lý đại cương",
                "Triết học Mác-Lênin", "Kinh tế chính trị", "Tâm lý học", "Xã hội học", "Lịch sử văn minh"
            };
            String[] authors = {"Nguyễn Văn B", "Trần Thị C", "Lê Văn D", "Phạm Văn E", "Hoàng Thị F"};
            String[] categories = {"Công nghệ thông tin", "Toán học", "Kinh tế", "Xã hội", "Văn học"};
            String[] images = {
                "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=500&auto=format",
                "https://images.unsplash.com/photo-1544716278-e20988c8690e?w=500&auto=format",
                "https://images.unsplash.com/photo-1543002588-bfa74002ed7e?w=500&auto=format",
                "https://images.unsplash.com/photo-1515879212621-c8b8e44a396d?w=500&auto=format",
                "https://images.unsplash.com/photo-1532012197267-da84d127e765?w=500&auto=format"
            };

            for (int i = 0; i < 25; i++) {
                Book b = new Book();
                b.setTitle(titles[i % titles.length]);
                b.setAuthor(authors[i % authors.length]);
                b.setCategory(categories[i % categories.length]);
                b.setPublisher("NXB " + (i % 2 == 0 ? "Trẻ" : "Kim Đồng"));
                b.setPublishedYear(2015 + (i % 10));
                b.setQuantity(5 + (i % 15));
                b.setPrice(50000.0 + (i * 10000));
                b.setLocation("Kệ " + (char)('A' + (i % 5)) + (i % 10));
                b.setStatus("Còn sách");
                b.setImageUrl(images[i % images.length]);
                bookRepository.save(b);
            }
        }
    }
}
