package com.ticketbay.monitor.controller;

import com.ticketbay.monitor.model.TicketItem;
import com.ticketbay.monitor.service.CrawlerService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "*") // Allow React to consume
public class DashboardController {

    @Autowired
    private CrawlerService crawlerService;

    @GetMapping("/tickets")
    public List<TicketItem> getTickets() {
        return crawlerService.getCrawledItems();
    }
    
    @GetMapping("/test-alert")
    public String triggerTestAlert() {
        // This endpoint can be used to manually trigger or test alerts if expanded
        return "Alert mechanism is active (check logs or telegram)";
    }
}
