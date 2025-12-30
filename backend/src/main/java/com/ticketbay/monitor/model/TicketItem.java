package com.ticketbay.monitor.model;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class TicketItem {
    private String title;
    private String price;
    private String date;
    private String link;
}
