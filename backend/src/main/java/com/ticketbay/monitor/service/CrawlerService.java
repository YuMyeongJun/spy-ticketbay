package com.ticketbay.monitor.service;

import com.ticketbay.monitor.model.TicketItem;
import org.jsoup.Jsoup;
import org.jsoup.nodes.Document;
import org.jsoup.nodes.Element;
import org.jsoup.select.Elements;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;

import java.io.IOException;
import java.util.ArrayList;
import java.util.Collections;
import java.util.List;

@Service
public class CrawlerService {

    @Autowired
    private TelegramService telegramService;

    @Value("${ticketbay.url}")
    private String ticketBayUrl;

    @Value("${price.threshold}")
    private int priceThreshold;

    private final List<TicketItem> crawledItems = new ArrayList<>();

    // 5 minutes = 300000 ms
    @Scheduled(fixedRateString = "${crawler.interval:300000}")
    public void crawl() {
        System.out.println("Starting crawling job...");
        try {
            // Note: Use a real User-Agent to avoid being blocked
            Document doc = Jsoup.connect(ticketBayUrl)
                    .userAgent("Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/58.0.3029.110 Safari/537.36")
                    .get();

            // Adjust these selectors based on actual Ticketbay HTML structure
            // This is a hypothetical selector pattern
            Elements items = doc.select(".list_area .list_item"); 

            List<TicketItem> newItems = new ArrayList<>();
            
            for (Element item : items) {
                String title = item.select(".tit").text();
                String priceStr = item.select(".price").text().replaceAll("[^0-9]", "");
                String link = "http://www.ticketbay.co.kr" + item.select("a").attr("href");
                String date = java.time.LocalDateTime.now().toString();

                if (!priceStr.isEmpty()) {
                    int price = Integer.parseInt(priceStr);
                    TicketItem ticketItem = new TicketItem(title, priceStr, date, link);
                    newItems.add(ticketItem);

                    // Check threshold
                    if (price >= priceThreshold) {
                        String msg = "🚨 암표 감지! \n제목: " + title + "\n가격: " + priceStr + "원\n링크: " + link;
                        telegramService.sendMessage(msg);
                    }
                }
            }

            // Update stored items (keep only latest 50 for dashboard)
            synchronized (crawledItems) {
                crawledItems.addAll(0, newItems);
                if (crawledItems.size() > 50) {
                    crawledItems.subList(50, crawledItems.size()).clear();
                }
            }
            
            System.out.println("Crawled " + newItems.size() + " items.");

        } catch (IOException e) {
            System.err.println("Crawling failed: " + e.getMessage());
        }
    }

    public List<TicketItem> getCrawledItems() {
        return Collections.unmodifiableList(crawledItems);
    }
}
