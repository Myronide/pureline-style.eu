# Wydajność

[Przewodnik po stylu kodu](../README.md) · [Oryginalna specyfikacja 1.8](../../../PURELINE_SPECIFICATION_1.8.md)

## Wydajność {#performance}

### PL-PERF-001 — Optymalizuj gorące ścieżki świadomie {#pl-perf-001--optimize-hot-paths-deliberately}

Domyślnie Pureline stawia czytelność na pierwszym miejscu, ale ścieżki wrażliwe na wydajność należy pisać świadomie.

Zmierz lub sprofiluj kod przed poświęceniem czytelności na rzecz niskopoziomowej złożoności. W gorących ścieżkach:

- unikaj zbędnych alokacji
- unikaj wielokrotnej refleksji
- buforuj kosztowne rozwiązywanie zależności i symboli
- używaj odpowiednich kolekcji
- unikaj ukrytego blokowania
- ograniczaj zbędne kopiowanie
- utrzymuj jasną własność

Optymalizacje wydajności muszą pozostać zrozumiałe.
