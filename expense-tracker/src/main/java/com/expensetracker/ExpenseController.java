package com.expensetracker;

import org.springframework.web.bind.annotation.*;
import org.springframework.beans.factory.annotation.Autowired;


import java.time.temporal.IsoFields;
import java.util.List;

@CrossOrigin(origins = "http://localhost:3000")
@RestController
public class ExpenseController {
    
    @Autowired
     private ExpenseRepository expenseRepository;

    private double monthlyBudget = 5000; // Example budget

     // Add a new expense
    @PostMapping("/add")
    public String addExpense(@RequestBody Expense expense) {
        expenseRepository.save(expense);

        // Calculate total spent this month
        double total = expenseRepository.findAll().stream()
                .filter(e -> e.getDate().getMonth() == expense.getDate().getMonth())
                .mapToDouble(Expense::getAmount)
                .sum();

        if (total > monthlyBudget) {
            return "Expense added! ⚠ Budget exceeded this month!";
        }

        return "Expense added!";
    }

     // View all expenses
    @GetMapping("/all")
    public List<Expense> getAllExpenses() {
        return expenseRepository.findAll();
    }

    // Get monthly total
    @GetMapping("/monthly-total")
    public double getMonthlyTotal(@RequestParam int month) {
        return expenseRepository.findAll().stream()
                .filter(e -> e.getDate().getMonthValue() == month)
                .mapToDouble(Expense::getAmount)
                .sum();
    }

     // Get weekly total
    @GetMapping("/weekly-total")
    public double getWeeklyTotal(@RequestParam int week, @RequestParam int year) {
        return expenseRepository.findAll().stream()
                .filter(e -> e.getDate().getYear() == year &&
                             e.getDate().get(IsoFields.WEEK_OF_WEEK_BASED_YEAR) == week)
                .mapToDouble(Expense::getAmount)
                .sum();
    }

     // 5️⃣ Set monthly budget dynamically
    @PostMapping("/set-budget")
    public String setBudget(@RequestParam double budget) {
        this.monthlyBudget = budget;
        return "Monthly budget set to " + budget;
    }
}
