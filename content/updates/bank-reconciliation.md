---
title: 'Bank reconciliation'
description: "Reconcile a bank statement in Bigcapital, check off cleared payments and deposits, and find outstanding transactions with the Reconciliation Status report."
date: '2026-11-20'
---

You can now check your books against your bank statement in **Banking → Reconcile**. Choose a bank account in your organization’s base currency, enter the statement dates and ending balance, then check off each payment and deposit that appears on the statement.

Bigcapital updates the cleared balance as you go. Once the difference reaches zero, choose **Reconcile**. If you need to look into a transaction first, choose **Save for later** and pick up where you left off.

![Ten cleared transactions match the $1,894 statement balance, with a $395 card processing fee left unchecked](/images/updates/bank-reconciliation/bank-reconciliation.png)

## Find outstanding transactions

In this example, the café recorded a $395 card processing fee on November 30, but the bank hadn’t cleared it yet. Leaving that fee unchecked brings the cleared balance to $1,894, exactly what’s on the statement. You can find the fee under **Unreconciled** in the **Reconciliation Status** report when your next statement arrives.

![The Unreconciled view shows the $395 fee as the only outstanding November transaction](/images/updates/bank-reconciliation/reconciliation-status.png)

[Release notes for v0.25.47](https://github.com/bigcapitalhq/bigcapital/releases/tag/v0.25.47)
