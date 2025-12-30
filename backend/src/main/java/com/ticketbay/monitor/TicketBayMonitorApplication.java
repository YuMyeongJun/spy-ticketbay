package com.ticketbay.monitor;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.scheduling.annotation.EnableScheduling;

@SpringBootApplication
@EnableScheduling
public class TicketBayMonitorApplication {

    public static void main(String[] args) {
        SpringApplication.run(TicketBayMonitorApplication.class, args);
    }

}
