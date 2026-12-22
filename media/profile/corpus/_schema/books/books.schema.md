---
x-abstract: true
x-extends: works
$schema: https://json-schema.org/draft/2020-12/schema
title: Book
description: >-
  One book, as a work, with the edition you have. Comics, manga and audiobooks count.
type: object
properties:
  author:
    description: Who wrote it.
    $ref: "#/$defs/names"
  translator:
    description: Who translated the edition you have.
    $ref: "#/$defs/names"
  narrator:
    description: Who reads the audiobook.
    $ref: "#/$defs/names"
  series:
    description: The series it belongs to.
    type: [string, "null"]
  series_number:
    description: Its place in the series. A novella between two books may be 1.5.
    type: [number, "null"]
  publisher:
    description: Who published the edition you have.
    type: [string, "null"]
  pages:
    description: How many pages the edition has.
    type: [integer, "null"]
    minimum: 0
  isbn:
    description: The edition's ISBN-10, in quotes, with no hyphens.
    type: [string, "null"]
    pattern: "^([0-9]{9}[0-9X])?$"
  isbn13:
    description: The edition's ISBN-13, with no hyphens.
    type: [integer, string, "null"]
    minimum: 9780000000000
    maximum: 9799999999999
    pattern: "^(97[89][0-9]{10})?$"
  openlibrary_id:
    description: Its Open Library id. One that ends in W is the work, and one that ends in M is an edition. Prefer the work.
    type: [string, "null"]
    pattern: "^OL[1-9][0-9]*[WM]$"
  goodreads_id:
    description: The book id in its Goodreads address, which is an edition's.
    $ref: "#/$defs/number-id"
$defs:
  names:
    type: [array, string, "null"]
    items: { type: string }
  number-id:
    type: [integer, string, "null"]
    minimum: 1
    pattern: "^[1-9][0-9]*$"
---

# Books

One note per book, however many editions of it you have read. `year` is the year the book first came
out. `publisher`, `pages`, `isbn` and `isbn13` describe the edition you have.

Put quotes around an `isbn`. Without them YAML reads it as a number and can drop a leading zero.

The fields that all media share are in [works](../works/works.schema.md).
