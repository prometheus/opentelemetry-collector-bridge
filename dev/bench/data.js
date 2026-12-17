window.BENCHMARK_DATA = {
  "lastUpdate": 1797530745042,
  "repoUrl": "https://github.com/prometheus/opentelemetry-collector-bridge",
  "entries": {
    "OpenTelemetry Collector Bridge Benchmarks": [
      {
        "commit": {
          "author": {
            "email": "arthursens2005@gmail.com",
            "name": "Arthur Silva Sens",
            "username": "ArthurSens"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "9868712b5942413baaf77f0fe16ec22b996a72d9",
          "message": "Merge pull request #16 from prometheus/bench\n\nMore benchmark adjustments",
          "timestamp": "2026-03-06T13:34:48-03:00",
          "tree_id": "fb4e3026cc17f5cbd31290ac03df5399297875e6",
          "url": "https://github.com/prometheus/opentelemetry-collector-bridge/commit/9868712b5942413baaf77f0fe16ec22b996a72d9"
        },
        "date": 1772814945134,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10",
            "value": 1254458,
            "unit": "ns/op\t  829399 B/op\t   12062 allocs/op",
            "extra": "9519 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10 - ns/op",
            "value": 1254458,
            "unit": "ns/op",
            "extra": "9519 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10 - B/op",
            "value": 829399,
            "unit": "B/op",
            "extra": "9519 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10 - allocs/op",
            "value": 12062,
            "unit": "allocs/op",
            "extra": "9519 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10",
            "value": 2685886,
            "unit": "ns/op\t 2437397 B/op\t   42362 allocs/op",
            "extra": "4478 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10 - ns/op",
            "value": 2685886,
            "unit": "ns/op",
            "extra": "4478 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10 - B/op",
            "value": 2437397,
            "unit": "B/op",
            "extra": "4478 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10 - allocs/op",
            "value": 42362,
            "unit": "allocs/op",
            "extra": "4478 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10",
            "value": 1859719,
            "unit": "ns/op\t 1354240 B/op\t   22061 allocs/op",
            "extra": "6421 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10 - ns/op",
            "value": 1859719,
            "unit": "ns/op",
            "extra": "6421 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10 - B/op",
            "value": 1354240,
            "unit": "B/op",
            "extra": "6421 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10 - allocs/op",
            "value": 22061,
            "unit": "allocs/op",
            "extra": "6421 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "arthursens2005@gmail.com",
            "name": "Arthur Silva Sens",
            "username": "ArthurSens"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "dc6596544b6967cebcce4e57c80c9062f116f4f0",
          "message": "Merge pull request #15 from prometheus/deps-update/actions-checkout-6.x\n\nUpdate actions/checkout action to v6",
          "timestamp": "2026-03-06T13:35:19-03:00",
          "tree_id": "d4a054b3eafb37e9cbf8b54561ad77d2442cb613",
          "url": "https://github.com/prometheus/opentelemetry-collector-bridge/commit/dc6596544b6967cebcce4e57c80c9062f116f4f0"
        },
        "date": 1772814980058,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10",
            "value": 1263153,
            "unit": "ns/op\t  829404 B/op\t   12062 allocs/op",
            "extra": "9552 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10 - ns/op",
            "value": 1263153,
            "unit": "ns/op",
            "extra": "9552 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10 - B/op",
            "value": 829404,
            "unit": "B/op",
            "extra": "9552 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10 - allocs/op",
            "value": 12062,
            "unit": "allocs/op",
            "extra": "9552 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10",
            "value": 2662610,
            "unit": "ns/op\t 2437395 B/op\t   42362 allocs/op",
            "extra": "4465 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10 - ns/op",
            "value": 2662610,
            "unit": "ns/op",
            "extra": "4465 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10 - B/op",
            "value": 2437395,
            "unit": "B/op",
            "extra": "4465 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10 - allocs/op",
            "value": 42362,
            "unit": "allocs/op",
            "extra": "4465 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10",
            "value": 1849371,
            "unit": "ns/op\t 1354241 B/op\t   22061 allocs/op",
            "extra": "6420 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10 - ns/op",
            "value": 1849371,
            "unit": "ns/op",
            "extra": "6420 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10 - B/op",
            "value": 1354241,
            "unit": "B/op",
            "extra": "6420 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10 - allocs/op",
            "value": 22061,
            "unit": "allocs/op",
            "extra": "6420 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "arthursens2005@gmail.com",
            "name": "Arthur Silva Sens",
            "username": "ArthurSens"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "06677a899eede6e38af428c5c0752cfc9079bf96",
          "message": "Merge pull request #17 from prometheus/deps-update/opentelemetry-go-dependencies\n\nUpdate OpenTelemetry Go dependencies",
          "timestamp": "2026-03-09T10:28:37-03:00",
          "tree_id": "85517cbc623127916d546c12a1ddb4bc3866b7ff",
          "url": "https://github.com/prometheus/opentelemetry-collector-bridge/commit/06677a899eede6e38af428c5c0752cfc9079bf96"
        },
        "date": 1773062995309,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10",
            "value": 1315554,
            "unit": "ns/op\t  829402 B/op\t   12062 allocs/op",
            "extra": "9046 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10 - ns/op",
            "value": 1315554,
            "unit": "ns/op",
            "extra": "9046 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10 - B/op",
            "value": 829402,
            "unit": "B/op",
            "extra": "9046 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10 - allocs/op",
            "value": 12062,
            "unit": "allocs/op",
            "extra": "9046 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10",
            "value": 2774821,
            "unit": "ns/op\t 2437395 B/op\t   42362 allocs/op",
            "extra": "4185 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10 - ns/op",
            "value": 2774821,
            "unit": "ns/op",
            "extra": "4185 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10 - B/op",
            "value": 2437395,
            "unit": "B/op",
            "extra": "4185 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10 - allocs/op",
            "value": 42362,
            "unit": "allocs/op",
            "extra": "4185 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10",
            "value": 1941434,
            "unit": "ns/op\t 1354239 B/op\t   22061 allocs/op",
            "extra": "6196 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10 - ns/op",
            "value": 1941434,
            "unit": "ns/op",
            "extra": "6196 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10 - B/op",
            "value": 1354239,
            "unit": "B/op",
            "extra": "6196 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10 - allocs/op",
            "value": 22061,
            "unit": "allocs/op",
            "extra": "6196 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "arthursens2005@gmail.com",
            "name": "Arthur Silva Sens",
            "username": "ArthurSens"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "4d4110f4b9e8786a851d266f1aeaf35d4868027b",
          "message": "Merge pull request #18 from prometheus/deps-update/opentelemetry-go-dependencies\n\nUpdate OpenTelemetry Go dependencies",
          "timestamp": "2026-03-17T17:42:41-03:00",
          "tree_id": "dc29c9acb29f1f074d1c0501aa7b85099e563608",
          "url": "https://github.com/prometheus/opentelemetry-collector-bridge/commit/4d4110f4b9e8786a851d266f1aeaf35d4868027b"
        },
        "date": 1773780238203,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10",
            "value": 1262504,
            "unit": "ns/op\t  845411 B/op\t   12062 allocs/op",
            "extra": "9531 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10 - ns/op",
            "value": 1262504,
            "unit": "ns/op",
            "extra": "9531 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10 - B/op",
            "value": 845411,
            "unit": "B/op",
            "extra": "9531 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10 - allocs/op",
            "value": 12062,
            "unit": "allocs/op",
            "extra": "9531 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10",
            "value": 2751151,
            "unit": "ns/op\t 2453423 B/op\t   42362 allocs/op",
            "extra": "4338 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10 - ns/op",
            "value": 2751151,
            "unit": "ns/op",
            "extra": "4338 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10 - B/op",
            "value": 2453423,
            "unit": "B/op",
            "extra": "4338 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10 - allocs/op",
            "value": 42362,
            "unit": "allocs/op",
            "extra": "4338 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10",
            "value": 1855616,
            "unit": "ns/op\t 1370254 B/op\t   22061 allocs/op",
            "extra": "6514 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10 - ns/op",
            "value": 1855616,
            "unit": "ns/op",
            "extra": "6514 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10 - B/op",
            "value": 1370254,
            "unit": "B/op",
            "extra": "6514 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10 - allocs/op",
            "value": 22061,
            "unit": "allocs/op",
            "extra": "6514 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "arthursens2005@gmail.com",
            "name": "Arthur Silva Sens",
            "username": "ArthurSens"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "5fc426455618fc6c7436a991545a64a38c23de4a",
          "message": "Merge pull request #21 from prometheus/deps-update/golangci-golangci-lint-action-9.x\n\nUpdate golangci/golangci-lint-action action to v9",
          "timestamp": "2026-03-17T17:45:27-03:00",
          "tree_id": "3610b92fac843efa97bd404e17fce5f6ccaca6d9",
          "url": "https://github.com/prometheus/opentelemetry-collector-bridge/commit/5fc426455618fc6c7436a991545a64a38c23de4a"
        },
        "date": 1773780381130,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10",
            "value": 1253776,
            "unit": "ns/op\t  845416 B/op\t   12062 allocs/op",
            "extra": "9393 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10 - ns/op",
            "value": 1253776,
            "unit": "ns/op",
            "extra": "9393 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10 - B/op",
            "value": 845416,
            "unit": "B/op",
            "extra": "9393 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10 - allocs/op",
            "value": 12062,
            "unit": "allocs/op",
            "extra": "9393 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10",
            "value": 2724552,
            "unit": "ns/op\t 2453415 B/op\t   42362 allocs/op",
            "extra": "4370 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10 - ns/op",
            "value": 2724552,
            "unit": "ns/op",
            "extra": "4370 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10 - B/op",
            "value": 2453415,
            "unit": "B/op",
            "extra": "4370 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10 - allocs/op",
            "value": 42362,
            "unit": "allocs/op",
            "extra": "4370 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10",
            "value": 1874614,
            "unit": "ns/op\t 1370256 B/op\t   22061 allocs/op",
            "extra": "6426 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10 - ns/op",
            "value": 1874614,
            "unit": "ns/op",
            "extra": "6426 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10 - B/op",
            "value": 1370256,
            "unit": "B/op",
            "extra": "6426 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10 - allocs/op",
            "value": 22061,
            "unit": "allocs/op",
            "extra": "6426 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "arthursens2005@gmail.com",
            "name": "Arthur Silva Sens",
            "username": "ArthurSens"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "19742a4988a7118228741ff57d2ce1d213fafcf4",
          "message": "Merge pull request #24 from kgeckhart/kgeckhart/migrate-to-scraperhelper\n\nMigrate to scraperhelper",
          "timestamp": "2026-04-02T20:04:17-03:00",
          "tree_id": "cf09158d662ffd742d4594b7bf41db5758fa2f5f",
          "url": "https://github.com/prometheus/opentelemetry-collector-bridge/commit/19742a4988a7118228741ff57d2ce1d213fafcf4"
        },
        "date": 1775171127956,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10",
            "value": 1259172,
            "unit": "ns/op\t  845416 B/op\t   12062 allocs/op",
            "extra": "9145 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10 - ns/op",
            "value": 1259172,
            "unit": "ns/op",
            "extra": "9145 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10 - B/op",
            "value": 845416,
            "unit": "B/op",
            "extra": "9145 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10 - allocs/op",
            "value": 12062,
            "unit": "allocs/op",
            "extra": "9145 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10",
            "value": 2758743,
            "unit": "ns/op\t 2453419 B/op\t   42362 allocs/op",
            "extra": "4320 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10 - ns/op",
            "value": 2758743,
            "unit": "ns/op",
            "extra": "4320 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10 - B/op",
            "value": 2453419,
            "unit": "B/op",
            "extra": "4320 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10 - allocs/op",
            "value": 42362,
            "unit": "allocs/op",
            "extra": "4320 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10",
            "value": 1870461,
            "unit": "ns/op\t 1370252 B/op\t   22061 allocs/op",
            "extra": "6330 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10 - ns/op",
            "value": 1870461,
            "unit": "ns/op",
            "extra": "6330 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10 - B/op",
            "value": 1370252,
            "unit": "B/op",
            "extra": "6330 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10 - allocs/op",
            "value": 22061,
            "unit": "allocs/op",
            "extra": "6330 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "arthursens2005@gmail.com",
            "name": "Arthur Silva Sens",
            "username": "ArthurSens"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "320125288fd9d4e649e91e1e1963b8435a69d545",
          "message": "Merge pull request #22 from prometheus/deps-update/actions-setup-go-6.x\n\nUpdate actions/setup-go action to v6.4.0",
          "timestamp": "2026-04-02T20:04:38-03:00",
          "tree_id": "06038ed34d3c998695d6ffeffb1697c37d2ad43f",
          "url": "https://github.com/prometheus/opentelemetry-collector-bridge/commit/320125288fd9d4e649e91e1e1963b8435a69d545"
        },
        "date": 1775171152074,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10",
            "value": 1266786,
            "unit": "ns/op\t  845416 B/op\t   12062 allocs/op",
            "extra": "9296 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10 - ns/op",
            "value": 1266786,
            "unit": "ns/op",
            "extra": "9296 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10 - B/op",
            "value": 845416,
            "unit": "B/op",
            "extra": "9296 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10 - allocs/op",
            "value": 12062,
            "unit": "allocs/op",
            "extra": "9296 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10",
            "value": 2755872,
            "unit": "ns/op\t 2453418 B/op\t   42362 allocs/op",
            "extra": "4170 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10 - ns/op",
            "value": 2755872,
            "unit": "ns/op",
            "extra": "4170 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10 - B/op",
            "value": 2453418,
            "unit": "B/op",
            "extra": "4170 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10 - allocs/op",
            "value": 42362,
            "unit": "allocs/op",
            "extra": "4170 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10",
            "value": 1850798,
            "unit": "ns/op\t 1370256 B/op\t   22061 allocs/op",
            "extra": "6568 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10 - ns/op",
            "value": 1850798,
            "unit": "ns/op",
            "extra": "6568 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10 - B/op",
            "value": 1370256,
            "unit": "B/op",
            "extra": "6568 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10 - allocs/op",
            "value": 22061,
            "unit": "allocs/op",
            "extra": "6568 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "arthursens2005@gmail.com",
            "name": "Arthur Silva Sens",
            "username": "ArthurSens"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "94f14af2d5761d60615bb133f6773b61e4423ae1",
          "message": "Merge pull request #23 from prometheus/deps-update/opentelemetry-go-dependencies\n\nUpdate OpenTelemetry Go dependencies",
          "timestamp": "2026-04-02T20:06:17-03:00",
          "tree_id": "9c10c7a0705e57009dffe4d0bac17db9d82652bd",
          "url": "https://github.com/prometheus/opentelemetry-collector-bridge/commit/94f14af2d5761d60615bb133f6773b61e4423ae1"
        },
        "date": 1775171258454,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10",
            "value": 1285422,
            "unit": "ns/op\t  845413 B/op\t   12062 allocs/op",
            "extra": "9234 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10 - ns/op",
            "value": 1285422,
            "unit": "ns/op",
            "extra": "9234 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10 - B/op",
            "value": 845413,
            "unit": "B/op",
            "extra": "9234 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10 - allocs/op",
            "value": 12062,
            "unit": "allocs/op",
            "extra": "9234 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10",
            "value": 2917625,
            "unit": "ns/op\t 2453421 B/op\t   42362 allocs/op",
            "extra": "4218 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10 - ns/op",
            "value": 2917625,
            "unit": "ns/op",
            "extra": "4218 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10 - B/op",
            "value": 2453421,
            "unit": "B/op",
            "extra": "4218 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10 - allocs/op",
            "value": 42362,
            "unit": "allocs/op",
            "extra": "4218 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10",
            "value": 1933443,
            "unit": "ns/op\t 1370255 B/op\t   22061 allocs/op",
            "extra": "5991 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10 - ns/op",
            "value": 1933443,
            "unit": "ns/op",
            "extra": "5991 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10 - B/op",
            "value": 1370255,
            "unit": "B/op",
            "extra": "5991 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10 - allocs/op",
            "value": 22061,
            "unit": "allocs/op",
            "extra": "5991 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "arthursens2005@gmail.com",
            "name": "Arthur Silva Sens",
            "username": "ArthurSens"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "0115c8664e19c9c47b4d149e601a094b69c9da15",
          "message": "Merge pull request #25 from prometheus/deps-update/opentelemetry-go-dependencies\n\nUpdate OpenTelemetry Go dependencies",
          "timestamp": "2026-04-07T10:18:19-03:00",
          "tree_id": "e94aa43d2734ec576fda39d2cf9a7ffc0e195d0a",
          "url": "https://github.com/prometheus/opentelemetry-collector-bridge/commit/0115c8664e19c9c47b4d149e601a094b69c9da15"
        },
        "date": 1775567975880,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10",
            "value": 1282878,
            "unit": "ns/op\t  845414 B/op\t   12062 allocs/op",
            "extra": "9192 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10 - ns/op",
            "value": 1282878,
            "unit": "ns/op",
            "extra": "9192 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10 - B/op",
            "value": 845414,
            "unit": "B/op",
            "extra": "9192 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10 - allocs/op",
            "value": 12062,
            "unit": "allocs/op",
            "extra": "9192 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10",
            "value": 2726172,
            "unit": "ns/op\t 2453412 B/op\t   42362 allocs/op",
            "extra": "4394 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10 - ns/op",
            "value": 2726172,
            "unit": "ns/op",
            "extra": "4394 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10 - B/op",
            "value": 2453412,
            "unit": "B/op",
            "extra": "4394 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10 - allocs/op",
            "value": 42362,
            "unit": "allocs/op",
            "extra": "4394 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10",
            "value": 1895471,
            "unit": "ns/op\t 1370258 B/op\t   22061 allocs/op",
            "extra": "6296 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10 - ns/op",
            "value": 1895471,
            "unit": "ns/op",
            "extra": "6296 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10 - B/op",
            "value": 1370258,
            "unit": "B/op",
            "extra": "6296 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10 - allocs/op",
            "value": 22061,
            "unit": "allocs/op",
            "extra": "6296 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "arthursens2005@gmail.com",
            "name": "Arthur Silva Sens",
            "username": "ArthurSens"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "5e92765d01563b43d343bc0054c2bc65c6bb6e8e",
          "message": "Merge pull request #26 from prometheus/deps-update/opentelemetry-go-dependencies\n\nUpdate OpenTelemetry Go dependencies",
          "timestamp": "2026-04-13T15:11:49-03:00",
          "tree_id": "29d2aeda8319eea61e8f80abd74f0e3146151b82",
          "url": "https://github.com/prometheus/opentelemetry-collector-bridge/commit/5e92765d01563b43d343bc0054c2bc65c6bb6e8e"
        },
        "date": 1776103994350,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10",
            "value": 1256952,
            "unit": "ns/op\t  845416 B/op\t   12062 allocs/op",
            "extra": "9288 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10 - ns/op",
            "value": 1256952,
            "unit": "ns/op",
            "extra": "9288 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10 - B/op",
            "value": 845416,
            "unit": "B/op",
            "extra": "9288 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10 - allocs/op",
            "value": 12062,
            "unit": "allocs/op",
            "extra": "9288 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10",
            "value": 2695685,
            "unit": "ns/op\t 2453409 B/op\t   42362 allocs/op",
            "extra": "4498 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10 - ns/op",
            "value": 2695685,
            "unit": "ns/op",
            "extra": "4498 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10 - B/op",
            "value": 2453409,
            "unit": "B/op",
            "extra": "4498 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10 - allocs/op",
            "value": 42362,
            "unit": "allocs/op",
            "extra": "4498 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10",
            "value": 1880982,
            "unit": "ns/op\t 1370257 B/op\t   22061 allocs/op",
            "extra": "6139 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10 - ns/op",
            "value": 1880982,
            "unit": "ns/op",
            "extra": "6139 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10 - B/op",
            "value": 1370257,
            "unit": "B/op",
            "extra": "6139 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10 - allocs/op",
            "value": 22061,
            "unit": "allocs/op",
            "extra": "6139 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "arthursens2005@gmail.com",
            "name": "Arthur Silva Sens",
            "username": "ArthurSens"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "f067db45609abb029db29e65fbffd0dbf754b202",
          "message": "Merge pull request #5 from prometheus/codeowners\n\nAdd Codeowners",
          "timestamp": "2026-04-20T16:57:00-03:00",
          "tree_id": "f70af72384a59ab8dfb08b4685bcb5fa0f9543f3",
          "url": "https://github.com/prometheus/opentelemetry-collector-bridge/commit/f067db45609abb029db29e65fbffd0dbf754b202"
        },
        "date": 1776715092928,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10",
            "value": 1189716,
            "unit": "ns/op\t  845415 B/op\t   12062 allocs/op",
            "extra": "10000 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10 - ns/op",
            "value": 1189716,
            "unit": "ns/op",
            "extra": "10000 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10 - B/op",
            "value": 845415,
            "unit": "B/op",
            "extra": "10000 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10 - allocs/op",
            "value": 12062,
            "unit": "allocs/op",
            "extra": "10000 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10",
            "value": 2659305,
            "unit": "ns/op\t 2453418 B/op\t   42362 allocs/op",
            "extra": "4412 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10 - ns/op",
            "value": 2659305,
            "unit": "ns/op",
            "extra": "4412 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10 - B/op",
            "value": 2453418,
            "unit": "B/op",
            "extra": "4412 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10 - allocs/op",
            "value": 42362,
            "unit": "allocs/op",
            "extra": "4412 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10",
            "value": 1792113,
            "unit": "ns/op\t 1370258 B/op\t   22061 allocs/op",
            "extra": "6692 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10 - ns/op",
            "value": 1792113,
            "unit": "ns/op",
            "extra": "6692 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10 - B/op",
            "value": 1370258,
            "unit": "B/op",
            "extra": "6692 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10 - allocs/op",
            "value": 22061,
            "unit": "allocs/op",
            "extra": "6692 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "arthursens2005@gmail.com",
            "name": "Arthur Silva Sens",
            "username": "ArthurSens"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "8d9338897ca90fb999c71f43c8d000f0571d69b5",
          "message": "Merge pull request #28 from prometheus/logwiring\n\nAdd receiver settings to Start and Shutdown methods",
          "timestamp": "2026-04-23T15:12:21-03:00",
          "tree_id": "7b953192c9b911594a554a1d74b7ce09980a50b6",
          "url": "https://github.com/prometheus/opentelemetry-collector-bridge/commit/8d9338897ca90fb999c71f43c8d000f0571d69b5"
        },
        "date": 1776967995934,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10",
            "value": 1304050,
            "unit": "ns/op\t  845414 B/op\t   12062 allocs/op",
            "extra": "9285 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10 - ns/op",
            "value": 1304050,
            "unit": "ns/op",
            "extra": "9285 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10 - B/op",
            "value": 845414,
            "unit": "B/op",
            "extra": "9285 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10 - allocs/op",
            "value": 12062,
            "unit": "allocs/op",
            "extra": "9285 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10",
            "value": 2836937,
            "unit": "ns/op\t 2453416 B/op\t   42362 allocs/op",
            "extra": "4208 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10 - ns/op",
            "value": 2836937,
            "unit": "ns/op",
            "extra": "4208 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10 - B/op",
            "value": 2453416,
            "unit": "B/op",
            "extra": "4208 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10 - allocs/op",
            "value": 42362,
            "unit": "allocs/op",
            "extra": "4208 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10",
            "value": 1918764,
            "unit": "ns/op\t 1370259 B/op\t   22061 allocs/op",
            "extra": "6334 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10 - ns/op",
            "value": 1918764,
            "unit": "ns/op",
            "extra": "6334 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10 - B/op",
            "value": 1370259,
            "unit": "B/op",
            "extra": "6334 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10 - allocs/op",
            "value": 22061,
            "unit": "allocs/op",
            "extra": "6334 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "arthursens2005@gmail.com",
            "name": "Arthur Silva Sens",
            "username": "ArthurSens"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "b223e6767c10c51a6363207284934f58a3992933",
          "message": "Merge pull request #29 from prometheus/deps-update/opentelemetry-go-dependencies\n\nUpdate OpenTelemetry Go dependencies",
          "timestamp": "2026-04-28T18:37:50-03:00",
          "tree_id": "4fb71c799071d0c37dd42d8bb0f252f0a9f01517",
          "url": "https://github.com/prometheus/opentelemetry-collector-bridge/commit/b223e6767c10c51a6363207284934f58a3992933"
        },
        "date": 1777412347828,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10",
            "value": 1261338,
            "unit": "ns/op\t  845411 B/op\t   12062 allocs/op",
            "extra": "9402 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10 - ns/op",
            "value": 1261338,
            "unit": "ns/op",
            "extra": "9402 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10 - B/op",
            "value": 845411,
            "unit": "B/op",
            "extra": "9402 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10 - allocs/op",
            "value": 12062,
            "unit": "allocs/op",
            "extra": "9402 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10",
            "value": 2776672,
            "unit": "ns/op\t 2453416 B/op\t   42362 allocs/op",
            "extra": "4263 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10 - ns/op",
            "value": 2776672,
            "unit": "ns/op",
            "extra": "4263 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10 - B/op",
            "value": 2453416,
            "unit": "B/op",
            "extra": "4263 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10 - allocs/op",
            "value": 42362,
            "unit": "allocs/op",
            "extra": "4263 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10",
            "value": 1906242,
            "unit": "ns/op\t 1370257 B/op\t   22061 allocs/op",
            "extra": "6316 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10 - ns/op",
            "value": 1906242,
            "unit": "ns/op",
            "extra": "6316 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10 - B/op",
            "value": 1370257,
            "unit": "B/op",
            "extra": "6316 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10 - allocs/op",
            "value": 22061,
            "unit": "allocs/op",
            "extra": "6316 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "arthursens2005@gmail.com",
            "name": "Arthur Silva Sens",
            "username": "ArthurSens"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "5551af82db56c01a9a24504dcdeafa36f82d39fc",
          "message": "Merge pull request #30 from prometheus/custom-config-decoders\n\nAdd ConfigDecoder interface, removing requirement of mapstructure tags",
          "timestamp": "2026-05-06T14:51:29-03:00",
          "tree_id": "9bb75ce0c283a6836e8f96f882e08e09f3ce36ed",
          "url": "https://github.com/prometheus/opentelemetry-collector-bridge/commit/5551af82db56c01a9a24504dcdeafa36f82d39fc"
        },
        "date": 1778089952518,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10",
            "value": 1252039,
            "unit": "ns/op\t  845414 B/op\t   12062 allocs/op",
            "extra": "9694 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10 - ns/op",
            "value": 1252039,
            "unit": "ns/op",
            "extra": "9694 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10 - B/op",
            "value": 845414,
            "unit": "B/op",
            "extra": "9694 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10 - allocs/op",
            "value": 12062,
            "unit": "allocs/op",
            "extra": "9694 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10",
            "value": 2771713,
            "unit": "ns/op\t 2453413 B/op\t   42362 allocs/op",
            "extra": "4424 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10 - ns/op",
            "value": 2771713,
            "unit": "ns/op",
            "extra": "4424 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10 - B/op",
            "value": 2453413,
            "unit": "B/op",
            "extra": "4424 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10 - allocs/op",
            "value": 42362,
            "unit": "allocs/op",
            "extra": "4424 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10",
            "value": 1862522,
            "unit": "ns/op\t 1370258 B/op\t   22061 allocs/op",
            "extra": "6483 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10 - ns/op",
            "value": 1862522,
            "unit": "ns/op",
            "extra": "6483 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10 - B/op",
            "value": 1370258,
            "unit": "B/op",
            "extra": "6483 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10 - allocs/op",
            "value": 22061,
            "unit": "allocs/op",
            "extra": "6483 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "arthursens2005@gmail.com",
            "name": "Arthur Silva Sens",
            "username": "ArthurSens"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "71f4c0e84f997664cdf4e6c1290b55490c5fdc63",
          "message": "Merge pull request #31 from prometheus/deps-update/opentelemetry-go-dependencies\n\nUpdate OpenTelemetry Go dependencies",
          "timestamp": "2026-05-11T14:42:01-03:00",
          "tree_id": "53f2bac1003f495a1a703505d60532aaad25732c",
          "url": "https://github.com/prometheus/opentelemetry-collector-bridge/commit/71f4c0e84f997664cdf4e6c1290b55490c5fdc63"
        },
        "date": 1778521410419,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10",
            "value": 1250166,
            "unit": "ns/op\t  845413 B/op\t   12062 allocs/op",
            "extra": "9506 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10 - ns/op",
            "value": 1250166,
            "unit": "ns/op",
            "extra": "9506 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10 - B/op",
            "value": 845413,
            "unit": "B/op",
            "extra": "9506 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10 - allocs/op",
            "value": 12062,
            "unit": "allocs/op",
            "extra": "9506 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10",
            "value": 2774592,
            "unit": "ns/op\t 2453419 B/op\t   42362 allocs/op",
            "extra": "4294 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10 - ns/op",
            "value": 2774592,
            "unit": "ns/op",
            "extra": "4294 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10 - B/op",
            "value": 2453419,
            "unit": "B/op",
            "extra": "4294 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10 - allocs/op",
            "value": 42362,
            "unit": "allocs/op",
            "extra": "4294 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10",
            "value": 1859935,
            "unit": "ns/op\t 1370253 B/op\t   22061 allocs/op",
            "extra": "6439 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10 - ns/op",
            "value": 1859935,
            "unit": "ns/op",
            "extra": "6439 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10 - B/op",
            "value": 1370253,
            "unit": "B/op",
            "extra": "6439 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10 - allocs/op",
            "value": 22061,
            "unit": "allocs/op",
            "extra": "6439 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "arthursens2005@gmail.com",
            "name": "Arthur Silva Sens",
            "username": "ArthurSens"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "23696235080f3e44e5f5fbe59fcf4bed0661e5fb",
          "message": "Merge pull request #32 from kgeckhart/kgeckhart/receiver-config-decoder\n\nconfig: make exporter Validate optional via type assertion",
          "timestamp": "2026-05-12T08:49:56-03:00",
          "tree_id": "a4e424cd85ee1ddfaefa21196921b5d41063f69a",
          "url": "https://github.com/prometheus/opentelemetry-collector-bridge/commit/23696235080f3e44e5f5fbe59fcf4bed0661e5fb"
        },
        "date": 1778586655354,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10",
            "value": 1239980,
            "unit": "ns/op\t  845418 B/op\t   12062 allocs/op",
            "extra": "9504 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10 - ns/op",
            "value": 1239980,
            "unit": "ns/op",
            "extra": "9504 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10 - B/op",
            "value": 845418,
            "unit": "B/op",
            "extra": "9504 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10 - allocs/op",
            "value": 12062,
            "unit": "allocs/op",
            "extra": "9504 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10",
            "value": 2691988,
            "unit": "ns/op\t 2453413 B/op\t   42362 allocs/op",
            "extra": "4506 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10 - ns/op",
            "value": 2691988,
            "unit": "ns/op",
            "extra": "4506 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10 - B/op",
            "value": 2453413,
            "unit": "B/op",
            "extra": "4506 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10 - allocs/op",
            "value": 42362,
            "unit": "allocs/op",
            "extra": "4506 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10",
            "value": 1852851,
            "unit": "ns/op\t 1370255 B/op\t   22061 allocs/op",
            "extra": "6452 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10 - ns/op",
            "value": 1852851,
            "unit": "ns/op",
            "extra": "6452 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10 - B/op",
            "value": 1370255,
            "unit": "B/op",
            "extra": "6452 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10 - allocs/op",
            "value": 22061,
            "unit": "allocs/op",
            "extra": "6452 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "arthursens2005@gmail.com",
            "name": "Arthur Silva Sens",
            "username": "ArthurSens"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "5008f6fde161294b8130f310e26412153db519b0",
          "message": "Merge pull request #33 from kgeckhart/kgeckhart/bridge-author-docs\n\ndoc: expand package docs for exporter authors",
          "timestamp": "2026-05-12T17:25:17-03:00",
          "tree_id": "02949e42ec1f95bc7ea46f6bb11f4ced3ff36366",
          "url": "https://github.com/prometheus/opentelemetry-collector-bridge/commit/5008f6fde161294b8130f310e26412153db519b0"
        },
        "date": 1778617577996,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10",
            "value": 1401308,
            "unit": "ns/op\t  845415 B/op\t   12062 allocs/op",
            "extra": "8635 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10 - ns/op",
            "value": 1401308,
            "unit": "ns/op",
            "extra": "8635 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10 - B/op",
            "value": 845415,
            "unit": "B/op",
            "extra": "8635 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10 - allocs/op",
            "value": 12062,
            "unit": "allocs/op",
            "extra": "8635 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10",
            "value": 3130739,
            "unit": "ns/op\t 2453417 B/op\t   42362 allocs/op",
            "extra": "3832 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10 - ns/op",
            "value": 3130739,
            "unit": "ns/op",
            "extra": "3832 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10 - B/op",
            "value": 2453417,
            "unit": "B/op",
            "extra": "3832 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10 - allocs/op",
            "value": 42362,
            "unit": "allocs/op",
            "extra": "3832 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10",
            "value": 2107961,
            "unit": "ns/op\t 1370254 B/op\t   22061 allocs/op",
            "extra": "5691 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10 - ns/op",
            "value": 2107961,
            "unit": "ns/op",
            "extra": "5691 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10 - B/op",
            "value": 1370254,
            "unit": "B/op",
            "extra": "5691 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10 - allocs/op",
            "value": 22061,
            "unit": "allocs/op",
            "extra": "5691 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "arthursens2005@gmail.com",
            "name": "Arthur Silva Sens",
            "username": "ArthurSens"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "de613a1516fb5e9340cee5b6fb1050d0cb638f85",
          "message": "Merge pull request #34 from prometheus/deps-update/opentelemetry-go-dependencies\n\nUpdate OpenTelemetry Go dependencies to v0.152.1",
          "timestamp": "2026-05-20T09:38:26-03:00",
          "tree_id": "291f402fde2d9728c31a98ecbe354b05b7853bfa",
          "url": "https://github.com/prometheus/opentelemetry-collector-bridge/commit/de613a1516fb5e9340cee5b6fb1050d0cb638f85"
        },
        "date": 1779280781876,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10",
            "value": 1202979,
            "unit": "ns/op\t  845415 B/op\t   12062 allocs/op",
            "extra": "10000 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10 - ns/op",
            "value": 1202979,
            "unit": "ns/op",
            "extra": "10000 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10 - B/op",
            "value": 845415,
            "unit": "B/op",
            "extra": "10000 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10 - allocs/op",
            "value": 12062,
            "unit": "allocs/op",
            "extra": "10000 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10",
            "value": 2850804,
            "unit": "ns/op\t 2453413 B/op\t   42362 allocs/op",
            "extra": "4480 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10 - ns/op",
            "value": 2850804,
            "unit": "ns/op",
            "extra": "4480 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10 - B/op",
            "value": 2453413,
            "unit": "B/op",
            "extra": "4480 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10 - allocs/op",
            "value": 42362,
            "unit": "allocs/op",
            "extra": "4480 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10",
            "value": 1828296,
            "unit": "ns/op\t 1370255 B/op\t   22061 allocs/op",
            "extra": "6242 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10 - ns/op",
            "value": 1828296,
            "unit": "ns/op",
            "extra": "6242 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10 - B/op",
            "value": 1370255,
            "unit": "B/op",
            "extra": "6242 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10 - allocs/op",
            "value": 22061,
            "unit": "allocs/op",
            "extra": "6242 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "arthursens2005@gmail.com",
            "name": "Arthur Silva Sens",
            "username": "ArthurSens"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "46922494b3099374b592304ee413597c48de584b",
          "message": "Merge pull request #45 from prometheus/deps-update/golangci-golangci-lint-action-9.x\n\nUpdate golangci/golangci-lint-action action to v9.2.1",
          "timestamp": "2026-05-22T10:26:03-03:00",
          "tree_id": "57552e95efd4fe3860f1584f899add2bfe620e50",
          "url": "https://github.com/prometheus/opentelemetry-collector-bridge/commit/46922494b3099374b592304ee413597c48de584b"
        },
        "date": 1779456435268,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10",
            "value": 1235890,
            "unit": "ns/op\t  845418 B/op\t   12062 allocs/op",
            "extra": "8460 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10 - ns/op",
            "value": 1235890,
            "unit": "ns/op",
            "extra": "8460 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10 - B/op",
            "value": 845418,
            "unit": "B/op",
            "extra": "8460 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10 - allocs/op",
            "value": 12062,
            "unit": "allocs/op",
            "extra": "8460 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10",
            "value": 2879786,
            "unit": "ns/op\t 2453410 B/op\t   42362 allocs/op",
            "extra": "4227 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10 - ns/op",
            "value": 2879786,
            "unit": "ns/op",
            "extra": "4227 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10 - B/op",
            "value": 2453410,
            "unit": "B/op",
            "extra": "4227 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10 - allocs/op",
            "value": 42362,
            "unit": "allocs/op",
            "extra": "4227 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10",
            "value": 1872879,
            "unit": "ns/op\t 1370252 B/op\t   22061 allocs/op",
            "extra": "6399 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10 - ns/op",
            "value": 1872879,
            "unit": "ns/op",
            "extra": "6399 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10 - B/op",
            "value": 1370252,
            "unit": "B/op",
            "extra": "6399 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10 - allocs/op",
            "value": 22061,
            "unit": "allocs/op",
            "extra": "6399 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "arthursens2005@gmail.com",
            "name": "Arthur Silva Sens",
            "username": "ArthurSens"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "97f39bcbe3553cde70a0bd7cb21f7cfbfdce5341",
          "message": "Merge pull request #35 from prometheus/migrate-mapstructure\n\nMigrate from unmaintained mapstructure",
          "timestamp": "2026-05-22T11:07:07-03:00",
          "tree_id": "3546c0b9ba88ffe90c55df89af42784c62b96e4a",
          "url": "https://github.com/prometheus/opentelemetry-collector-bridge/commit/97f39bcbe3553cde70a0bd7cb21f7cfbfdce5341"
        },
        "date": 1779458906005,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10",
            "value": 1277214,
            "unit": "ns/op\t  845415 B/op\t   12062 allocs/op",
            "extra": "9456 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10 - ns/op",
            "value": 1277214,
            "unit": "ns/op",
            "extra": "9456 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10 - B/op",
            "value": 845415,
            "unit": "B/op",
            "extra": "9456 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10 - allocs/op",
            "value": 12062,
            "unit": "allocs/op",
            "extra": "9456 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10",
            "value": 2746690,
            "unit": "ns/op\t 2453417 B/op\t   42362 allocs/op",
            "extra": "4393 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10 - ns/op",
            "value": 2746690,
            "unit": "ns/op",
            "extra": "4393 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10 - B/op",
            "value": 2453417,
            "unit": "B/op",
            "extra": "4393 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10 - allocs/op",
            "value": 42362,
            "unit": "allocs/op",
            "extra": "4393 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10",
            "value": 1893086,
            "unit": "ns/op\t 1370256 B/op\t   22061 allocs/op",
            "extra": "6314 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10 - ns/op",
            "value": 1893086,
            "unit": "ns/op",
            "extra": "6314 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10 - B/op",
            "value": 1370256,
            "unit": "B/op",
            "extra": "6314 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10 - allocs/op",
            "value": 22061,
            "unit": "allocs/op",
            "extra": "6314 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "arthursens2005@gmail.com",
            "name": "Arthur Silva Sens",
            "username": "ArthurSens"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "6dce2f28977d96b0dd3a5142641f411b8935455c",
          "message": "Merge pull request #50 from prometheus/deps-update/opentelemetry-go-dependencies\n\nUpdate OpenTelemetry Go dependencies",
          "timestamp": "2026-05-25T09:31:11-03:00",
          "tree_id": "0bf8bada84d73824a51621d3db763a3f2a91e093",
          "url": "https://github.com/prometheus/opentelemetry-collector-bridge/commit/6dce2f28977d96b0dd3a5142641f411b8935455c"
        },
        "date": 1779712342254,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10",
            "value": 1196847,
            "unit": "ns/op\t  845415 B/op\t   12062 allocs/op",
            "extra": "10000 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10 - ns/op",
            "value": 1196847,
            "unit": "ns/op",
            "extra": "10000 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10 - B/op",
            "value": 845415,
            "unit": "B/op",
            "extra": "10000 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10 - allocs/op",
            "value": 12062,
            "unit": "allocs/op",
            "extra": "10000 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10",
            "value": 2676548,
            "unit": "ns/op\t 2453415 B/op\t   42362 allocs/op",
            "extra": "4510 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10 - ns/op",
            "value": 2676548,
            "unit": "ns/op",
            "extra": "4510 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10 - B/op",
            "value": 2453415,
            "unit": "B/op",
            "extra": "4510 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10 - allocs/op",
            "value": 42362,
            "unit": "allocs/op",
            "extra": "4510 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10",
            "value": 1813443,
            "unit": "ns/op\t 1370254 B/op\t   22061 allocs/op",
            "extra": "6402 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10 - ns/op",
            "value": 1813443,
            "unit": "ns/op",
            "extra": "6402 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10 - B/op",
            "value": 1370254,
            "unit": "B/op",
            "extra": "6402 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10 - allocs/op",
            "value": 22061,
            "unit": "allocs/op",
            "extra": "6402 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "arthursens2005@gmail.com",
            "name": "Arthur Silva Sens",
            "username": "ArthurSens"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "c638c9cc2cd83ba491ffab7a8b4b9e40959a8f19",
          "message": "Merge pull request #52 from prometheus/deps-update/opentelemetry-go-dependencies\n\nUpdate OpenTelemetry Go dependencies to v1.44.0",
          "timestamp": "2026-05-27T15:44:15-03:00",
          "tree_id": "cb59812843708507fc56437d88a7062ddb95b3cb",
          "url": "https://github.com/prometheus/opentelemetry-collector-bridge/commit/c638c9cc2cd83ba491ffab7a8b4b9e40959a8f19"
        },
        "date": 1779907528333,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10",
            "value": 1229358,
            "unit": "ns/op\t  845417 B/op\t   12062 allocs/op",
            "extra": "9780 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10 - ns/op",
            "value": 1229358,
            "unit": "ns/op",
            "extra": "9780 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10 - B/op",
            "value": 845417,
            "unit": "B/op",
            "extra": "9780 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10 - allocs/op",
            "value": 12062,
            "unit": "allocs/op",
            "extra": "9780 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10",
            "value": 2689143,
            "unit": "ns/op\t 2453413 B/op\t   42362 allocs/op",
            "extra": "4410 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10 - ns/op",
            "value": 2689143,
            "unit": "ns/op",
            "extra": "4410 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10 - B/op",
            "value": 2453413,
            "unit": "B/op",
            "extra": "4410 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10 - allocs/op",
            "value": 42362,
            "unit": "allocs/op",
            "extra": "4410 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10",
            "value": 1816913,
            "unit": "ns/op\t 1370255 B/op\t   22061 allocs/op",
            "extra": "6561 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10 - ns/op",
            "value": 1816913,
            "unit": "ns/op",
            "extra": "6561 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10 - B/op",
            "value": 1370255,
            "unit": "B/op",
            "extra": "6561 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10 - allocs/op",
            "value": 22061,
            "unit": "allocs/op",
            "extra": "6561 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "arthursens2005@gmail.com",
            "name": "Arthur Silva Sens",
            "username": "ArthurSens"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "5524807be2b6b63a42600f95d9ab7f69c18535f5",
          "message": "Merge pull request #53 from prometheus/update-from-prombot\n\nAdd changes from https://github.com/prometheus/opentelemetry-collecto…",
          "timestamp": "2026-05-27T15:48:28-03:00",
          "tree_id": "60b377c32e53a6de51e7441f8b0b663d6b42bd00",
          "url": "https://github.com/prometheus/opentelemetry-collector-bridge/commit/5524807be2b6b63a42600f95d9ab7f69c18535f5"
        },
        "date": 1779907762172,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10",
            "value": 1220408,
            "unit": "ns/op\t  845415 B/op\t   12062 allocs/op",
            "extra": "9784 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10 - ns/op",
            "value": 1220408,
            "unit": "ns/op",
            "extra": "9784 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10 - B/op",
            "value": 845415,
            "unit": "B/op",
            "extra": "9784 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10 - allocs/op",
            "value": 12062,
            "unit": "allocs/op",
            "extra": "9784 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10",
            "value": 2723656,
            "unit": "ns/op\t 2453418 B/op\t   42362 allocs/op",
            "extra": "4411 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10 - ns/op",
            "value": 2723656,
            "unit": "ns/op",
            "extra": "4411 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10 - B/op",
            "value": 2453418,
            "unit": "B/op",
            "extra": "4411 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10 - allocs/op",
            "value": 42362,
            "unit": "allocs/op",
            "extra": "4411 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10",
            "value": 1838457,
            "unit": "ns/op\t 1370256 B/op\t   22061 allocs/op",
            "extra": "6512 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10 - ns/op",
            "value": 1838457,
            "unit": "ns/op",
            "extra": "6512 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10 - B/op",
            "value": 1370256,
            "unit": "B/op",
            "extra": "6512 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10 - allocs/op",
            "value": 22061,
            "unit": "allocs/op",
            "extra": "6512 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "arthursens2005@gmail.com",
            "name": "Arthur Silva Sens",
            "username": "ArthurSens"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "278258119d532f0bab3ba55f1141f6cb1ad82fc6",
          "message": "Merge pull request #54 from prometheus/deps-update/golangci-golangci-lint-action-9.x\n\nUpdate golangci/golangci-lint-action action to v9.2.1",
          "timestamp": "2026-05-27T15:50:00-03:00",
          "tree_id": "739371fa452d3bcb6b7af620ef41357c9caa8aa9",
          "url": "https://github.com/prometheus/opentelemetry-collector-bridge/commit/278258119d532f0bab3ba55f1141f6cb1ad82fc6"
        },
        "date": 1779907860375,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10",
            "value": 1214000,
            "unit": "ns/op\t  845415 B/op\t   12062 allocs/op",
            "extra": "9993 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10 - ns/op",
            "value": 1214000,
            "unit": "ns/op",
            "extra": "9993 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10 - B/op",
            "value": 845415,
            "unit": "B/op",
            "extra": "9993 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10 - allocs/op",
            "value": 12062,
            "unit": "allocs/op",
            "extra": "9993 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10",
            "value": 2707783,
            "unit": "ns/op\t 2453412 B/op\t   42362 allocs/op",
            "extra": "4456 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10 - ns/op",
            "value": 2707783,
            "unit": "ns/op",
            "extra": "4456 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10 - B/op",
            "value": 2453412,
            "unit": "B/op",
            "extra": "4456 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10 - allocs/op",
            "value": 42362,
            "unit": "allocs/op",
            "extra": "4456 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10",
            "value": 1842268,
            "unit": "ns/op\t 1370254 B/op\t   22061 allocs/op",
            "extra": "6541 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10 - ns/op",
            "value": 1842268,
            "unit": "ns/op",
            "extra": "6541 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10 - B/op",
            "value": 1370254,
            "unit": "B/op",
            "extra": "6541 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10 - allocs/op",
            "value": 22061,
            "unit": "allocs/op",
            "extra": "6541 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "arthursens2005@gmail.com",
            "name": "Arthur Silva Sens",
            "username": "ArthurSens"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "72ef3d8e47780a5a791112331e691ff29f1892b6",
          "message": "Merge pull request #55 from prometheus/deps-update/opentelemetry-go-dependencies",
          "timestamp": "2026-05-28T08:02:53-03:00",
          "tree_id": "b90eac60fde88cc914320aec32ce08f1a5201dad",
          "url": "https://github.com/prometheus/opentelemetry-collector-bridge/commit/72ef3d8e47780a5a791112331e691ff29f1892b6"
        },
        "date": 1779966254283,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10",
            "value": 1241909,
            "unit": "ns/op\t  845424 B/op\t   12062 allocs/op",
            "extra": "9583 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10 - ns/op",
            "value": 1241909,
            "unit": "ns/op",
            "extra": "9583 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10 - B/op",
            "value": 845424,
            "unit": "B/op",
            "extra": "9583 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10 - allocs/op",
            "value": 12062,
            "unit": "allocs/op",
            "extra": "9583 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10",
            "value": 2867861,
            "unit": "ns/op\t 2453413 B/op\t   42362 allocs/op",
            "extra": "4237 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10 - ns/op",
            "value": 2867861,
            "unit": "ns/op",
            "extra": "4237 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10 - B/op",
            "value": 2453413,
            "unit": "B/op",
            "extra": "4237 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10 - allocs/op",
            "value": 42362,
            "unit": "allocs/op",
            "extra": "4237 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10",
            "value": 1897508,
            "unit": "ns/op\t 1370256 B/op\t   22061 allocs/op",
            "extra": "6273 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10 - ns/op",
            "value": 1897508,
            "unit": "ns/op",
            "extra": "6273 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10 - B/op",
            "value": 1370256,
            "unit": "B/op",
            "extra": "6273 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10 - allocs/op",
            "value": 22061,
            "unit": "allocs/op",
            "extra": "6273 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "arthursens2005@gmail.com",
            "name": "Arthur Silva Sens",
            "username": "ArthurSens"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "f2914e1d6e20910ad811cbb2799739f1580ee3da",
          "message": "Merge pull request #57 from roidelapluie/roidelapluie/gh-token-migrate\n\nci: harden actions/checkout with persist-credentials: false",
          "timestamp": "2026-06-01T14:18:33-03:00",
          "tree_id": "621421f58f3e2926dde3a878de6e7e73e438eb12",
          "url": "https://github.com/prometheus/opentelemetry-collector-bridge/commit/f2914e1d6e20910ad811cbb2799739f1580ee3da"
        },
        "date": 1780334369536,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10",
            "value": 1276507,
            "unit": "ns/op\t  845416 B/op\t   12062 allocs/op",
            "extra": "9273 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10 - ns/op",
            "value": 1276507,
            "unit": "ns/op",
            "extra": "9273 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10 - B/op",
            "value": 845416,
            "unit": "B/op",
            "extra": "9273 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10 - allocs/op",
            "value": 12062,
            "unit": "allocs/op",
            "extra": "9273 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10",
            "value": 2754307,
            "unit": "ns/op\t 2453413 B/op\t   42362 allocs/op",
            "extra": "4416 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10 - ns/op",
            "value": 2754307,
            "unit": "ns/op",
            "extra": "4416 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10 - B/op",
            "value": 2453413,
            "unit": "B/op",
            "extra": "4416 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10 - allocs/op",
            "value": 42362,
            "unit": "allocs/op",
            "extra": "4416 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10",
            "value": 1902107,
            "unit": "ns/op\t 1370257 B/op\t   22061 allocs/op",
            "extra": "6229 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10 - ns/op",
            "value": 1902107,
            "unit": "ns/op",
            "extra": "6229 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10 - B/op",
            "value": 1370257,
            "unit": "B/op",
            "extra": "6229 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10 - allocs/op",
            "value": 22061,
            "unit": "allocs/op",
            "extra": "6229 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "arthursens2005@gmail.com",
            "name": "Arthur Silva Sens",
            "username": "ArthurSens"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "c459356638cbab0b15e5db9d7fc978a6168e191e",
          "message": "Merge pull request #58 from kgeckhart/kgeckhart/untagged-config-decoder\n\nfactory: add NewFactoryWithUntaggedConfig and WithDecodeHooks",
          "timestamp": "2026-06-01T14:40:50-03:00",
          "tree_id": "c4782273d0ec623c7444157417e862b6c6d97ad7",
          "url": "https://github.com/prometheus/opentelemetry-collector-bridge/commit/c459356638cbab0b15e5db9d7fc978a6168e191e"
        },
        "date": 1780335717944,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10",
            "value": 1281131,
            "unit": "ns/op\t  845417 B/op\t   12062 allocs/op",
            "extra": "9345 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10 - ns/op",
            "value": 1281131,
            "unit": "ns/op",
            "extra": "9345 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10 - B/op",
            "value": 845417,
            "unit": "B/op",
            "extra": "9345 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10 - allocs/op",
            "value": 12062,
            "unit": "allocs/op",
            "extra": "9345 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10",
            "value": 2866583,
            "unit": "ns/op\t 2453417 B/op\t   42362 allocs/op",
            "extra": "4254 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10 - ns/op",
            "value": 2866583,
            "unit": "ns/op",
            "extra": "4254 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10 - B/op",
            "value": 2453417,
            "unit": "B/op",
            "extra": "4254 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10 - allocs/op",
            "value": 42362,
            "unit": "allocs/op",
            "extra": "4254 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10",
            "value": 1888177,
            "unit": "ns/op\t 1370253 B/op\t   22061 allocs/op",
            "extra": "6440 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10 - ns/op",
            "value": 1888177,
            "unit": "ns/op",
            "extra": "6440 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10 - B/op",
            "value": 1370253,
            "unit": "B/op",
            "extra": "6440 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10 - allocs/op",
            "value": 22061,
            "unit": "allocs/op",
            "extra": "6440 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "arthursens2005@gmail.com",
            "name": "Arthur Silva Sens",
            "username": "ArthurSens"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "428ca83bb94f6d5315a550f4d4c15e1ee5cf4ce4",
          "message": "Merge pull request #65 from prometheus/fix-decode-empty-exporter-config\n\nfactory: decode empty exporter config",
          "timestamp": "2026-06-01T15:55:55-03:00",
          "tree_id": "98d84af46ae59055f059cb3f492cfc80f967aa01",
          "url": "https://github.com/prometheus/opentelemetry-collector-bridge/commit/428ca83bb94f6d5315a550f4d4c15e1ee5cf4ce4"
        },
        "date": 1780340213383,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10",
            "value": 1191446,
            "unit": "ns/op\t  845414 B/op\t   12062 allocs/op",
            "extra": "10000 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10 - ns/op",
            "value": 1191446,
            "unit": "ns/op",
            "extra": "10000 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10 - B/op",
            "value": 845414,
            "unit": "B/op",
            "extra": "10000 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10 - allocs/op",
            "value": 12062,
            "unit": "allocs/op",
            "extra": "10000 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10",
            "value": 2595212,
            "unit": "ns/op\t 2453409 B/op\t   42362 allocs/op",
            "extra": "4644 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10 - ns/op",
            "value": 2595212,
            "unit": "ns/op",
            "extra": "4644 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10 - B/op",
            "value": 2453409,
            "unit": "B/op",
            "extra": "4644 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10 - allocs/op",
            "value": 42362,
            "unit": "allocs/op",
            "extra": "4644 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10",
            "value": 1794547,
            "unit": "ns/op\t 1370252 B/op\t   22061 allocs/op",
            "extra": "6748 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10 - ns/op",
            "value": 1794547,
            "unit": "ns/op",
            "extra": "6748 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10 - B/op",
            "value": 1370252,
            "unit": "B/op",
            "extra": "6748 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10 - allocs/op",
            "value": 22061,
            "unit": "allocs/op",
            "extra": "6748 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "arthursens2005@gmail.com",
            "name": "Arthur Silva Sens",
            "username": "ArthurSens"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "f4670aed1b51400072586fd32dff8c637a5568ad",
          "message": "Merge pull request #66 from prometheus/deps-update/actions-checkout-6.x\n\nUpdate actions/checkout action to v6.0.3",
          "timestamp": "2026-06-02T16:41:31-03:00",
          "tree_id": "80afd20144f2670987a0586c83a413e1f23d0aa5",
          "url": "https://github.com/prometheus/opentelemetry-collector-bridge/commit/f4670aed1b51400072586fd32dff8c637a5568ad"
        },
        "date": 1780429347544,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10",
            "value": 1199929,
            "unit": "ns/op\t  845412 B/op\t   12062 allocs/op",
            "extra": "9783 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10 - ns/op",
            "value": 1199929,
            "unit": "ns/op",
            "extra": "9783 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10 - B/op",
            "value": 845412,
            "unit": "B/op",
            "extra": "9783 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10 - allocs/op",
            "value": 12062,
            "unit": "allocs/op",
            "extra": "9783 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10",
            "value": 2636363,
            "unit": "ns/op\t 2453411 B/op\t   42362 allocs/op",
            "extra": "4550 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10 - ns/op",
            "value": 2636363,
            "unit": "ns/op",
            "extra": "4550 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10 - B/op",
            "value": 2453411,
            "unit": "B/op",
            "extra": "4550 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10 - allocs/op",
            "value": 42362,
            "unit": "allocs/op",
            "extra": "4550 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10",
            "value": 1800221,
            "unit": "ns/op\t 1370255 B/op\t   22061 allocs/op",
            "extra": "6612 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10 - ns/op",
            "value": 1800221,
            "unit": "ns/op",
            "extra": "6612 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10 - B/op",
            "value": 1370255,
            "unit": "B/op",
            "extra": "6612 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10 - allocs/op",
            "value": 22061,
            "unit": "allocs/op",
            "extra": "6612 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "arthursens2005@gmail.com",
            "name": "Arthur Silva Sens",
            "username": "ArthurSens"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "2bc02249594ad42eabf7d0df1c0151504b7848de",
          "message": "Merge pull request #67 from prometheus/deps-update/opentelemetry-go-dependencies\n\nUpdate OpenTelemetry Go dependencies",
          "timestamp": "2026-06-09T09:31:17-03:00",
          "tree_id": "9a3ead329882755c6e44026fd9f7a8371256cdaf",
          "url": "https://github.com/prometheus/opentelemetry-collector-bridge/commit/2bc02249594ad42eabf7d0df1c0151504b7848de"
        },
        "date": 1781008357401,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10",
            "value": 1272463,
            "unit": "ns/op\t  845413 B/op\t   12062 allocs/op",
            "extra": "9679 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10 - ns/op",
            "value": 1272463,
            "unit": "ns/op",
            "extra": "9679 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10 - B/op",
            "value": 845413,
            "unit": "B/op",
            "extra": "9679 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10 - allocs/op",
            "value": 12062,
            "unit": "allocs/op",
            "extra": "9679 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10",
            "value": 2714531,
            "unit": "ns/op\t 2453412 B/op\t   42362 allocs/op",
            "extra": "4449 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10 - ns/op",
            "value": 2714531,
            "unit": "ns/op",
            "extra": "4449 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10 - B/op",
            "value": 2453412,
            "unit": "B/op",
            "extra": "4449 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10 - allocs/op",
            "value": 42362,
            "unit": "allocs/op",
            "extra": "4449 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10",
            "value": 1896923,
            "unit": "ns/op\t 1370256 B/op\t   22061 allocs/op",
            "extra": "6320 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10 - ns/op",
            "value": 1896923,
            "unit": "ns/op",
            "extra": "6320 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10 - B/op",
            "value": 1370256,
            "unit": "B/op",
            "extra": "6320 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10 - allocs/op",
            "value": 22061,
            "unit": "allocs/op",
            "extra": "6320 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "arthursens2005@gmail.com",
            "name": "Arthur Silva Sens",
            "username": "ArthurSens"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "57dafe79e37a39a081e3581f52a773b0c0b22b02",
          "message": "Merge pull request #68 from kgeckhart/kgeckhart/untagged-component-defaults\n\nfactory: derive component defaults from the config struct",
          "timestamp": "2026-06-11T12:59:21-03:00",
          "tree_id": "10c34b6c6b771d187ac7ae6afec8e0f48c9d28ee",
          "url": "https://github.com/prometheus/opentelemetry-collector-bridge/commit/57dafe79e37a39a081e3581f52a773b0c0b22b02"
        },
        "date": 1781193639393,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10",
            "value": 1204527,
            "unit": "ns/op\t  845415 B/op\t   12062 allocs/op",
            "extra": "9967 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10 - ns/op",
            "value": 1204527,
            "unit": "ns/op",
            "extra": "9967 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10 - B/op",
            "value": 845415,
            "unit": "B/op",
            "extra": "9967 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10 - allocs/op",
            "value": 12062,
            "unit": "allocs/op",
            "extra": "9967 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10",
            "value": 2697689,
            "unit": "ns/op\t 2453417 B/op\t   42362 allocs/op",
            "extra": "4462 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10 - ns/op",
            "value": 2697689,
            "unit": "ns/op",
            "extra": "4462 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10 - B/op",
            "value": 2453417,
            "unit": "B/op",
            "extra": "4462 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10 - allocs/op",
            "value": 42362,
            "unit": "allocs/op",
            "extra": "4462 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10",
            "value": 1798181,
            "unit": "ns/op\t 1370252 B/op\t   22061 allocs/op",
            "extra": "6680 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10 - ns/op",
            "value": 1798181,
            "unit": "ns/op",
            "extra": "6680 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10 - B/op",
            "value": 1370252,
            "unit": "B/op",
            "extra": "6680 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10 - allocs/op",
            "value": 22061,
            "unit": "allocs/op",
            "extra": "6680 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "prometheus-team@googlegroups.com",
            "name": "PrometheusBot",
            "username": "prombot"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "ed12d638743105cfbfc3f61278da747475d7aec8",
          "message": "Update common Prometheus files (#56)\n\nSigned-off-by: prombot <prometheus-team@googlegroups.com>",
          "timestamp": "2026-06-23T14:18:37+02:00",
          "tree_id": "56a94d8a470de80022602fdcd2eb4f842859573a",
          "url": "https://github.com/prometheus/opentelemetry-collector-bridge/commit/ed12d638743105cfbfc3f61278da747475d7aec8"
        },
        "date": 1782217176519,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10",
            "value": 1273642,
            "unit": "ns/op\t  845417 B/op\t   12062 allocs/op",
            "extra": "9368 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10 - ns/op",
            "value": 1273642,
            "unit": "ns/op",
            "extra": "9368 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10 - B/op",
            "value": 845417,
            "unit": "B/op",
            "extra": "9368 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10 - allocs/op",
            "value": 12062,
            "unit": "allocs/op",
            "extra": "9368 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10",
            "value": 2742260,
            "unit": "ns/op\t 2453413 B/op\t   42362 allocs/op",
            "extra": "4375 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10 - ns/op",
            "value": 2742260,
            "unit": "ns/op",
            "extra": "4375 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10 - B/op",
            "value": 2453413,
            "unit": "B/op",
            "extra": "4375 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10 - allocs/op",
            "value": 42362,
            "unit": "allocs/op",
            "extra": "4375 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10",
            "value": 1898976,
            "unit": "ns/op\t 1370255 B/op\t   22061 allocs/op",
            "extra": "6258 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10 - ns/op",
            "value": 1898976,
            "unit": "ns/op",
            "extra": "6258 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10 - B/op",
            "value": 1370255,
            "unit": "B/op",
            "extra": "6258 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10 - allocs/op",
            "value": 22061,
            "unit": "allocs/op",
            "extra": "6258 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "prometheus-team@googlegroups.com",
            "name": "PrometheusBot",
            "username": "prombot"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "bb87e779779d41275efbb84fc1e0f4b434b28371",
          "message": "Update common Prometheus files (#71)\n\nSigned-off-by: prombot <prometheus-team@googlegroups.com>",
          "timestamp": "2026-06-24T06:09:50+02:00",
          "tree_id": "5bd539d52e441bad00769355a83bf6a17661417a",
          "url": "https://github.com/prometheus/opentelemetry-collector-bridge/commit/bb87e779779d41275efbb84fc1e0f4b434b28371"
        },
        "date": 1782274242337,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10",
            "value": 1255378,
            "unit": "ns/op\t  845415 B/op\t   12062 allocs/op",
            "extra": "9486 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10 - ns/op",
            "value": 1255378,
            "unit": "ns/op",
            "extra": "9486 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10 - B/op",
            "value": 845415,
            "unit": "B/op",
            "extra": "9486 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10 - allocs/op",
            "value": 12062,
            "unit": "allocs/op",
            "extra": "9486 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10",
            "value": 2735379,
            "unit": "ns/op\t 2453415 B/op\t   42362 allocs/op",
            "extra": "4297 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10 - ns/op",
            "value": 2735379,
            "unit": "ns/op",
            "extra": "4297 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10 - B/op",
            "value": 2453415,
            "unit": "B/op",
            "extra": "4297 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10 - allocs/op",
            "value": 42362,
            "unit": "allocs/op",
            "extra": "4297 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10",
            "value": 1878324,
            "unit": "ns/op\t 1370259 B/op\t   22061 allocs/op",
            "extra": "6387 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10 - ns/op",
            "value": 1878324,
            "unit": "ns/op",
            "extra": "6387 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10 - B/op",
            "value": 1370259,
            "unit": "B/op",
            "extra": "6387 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10 - allocs/op",
            "value": 22061,
            "unit": "allocs/op",
            "extra": "6387 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "arthursens2005@gmail.com",
            "name": "Arthur Silva Sens",
            "username": "ArthurSens"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "b77eb20363cdec1953dab12cec4c139388081051",
          "message": "Merge pull request #72 from prometheus/deps-update/opentelemetry-go-dependencies\n\nUpdate OpenTelemetry Go dependencies",
          "timestamp": "2026-06-24T16:02:55-03:00",
          "tree_id": "89858bce9cd04846419ab8a5d74ab81c43a9b52d",
          "url": "https://github.com/prometheus/opentelemetry-collector-bridge/commit/b77eb20363cdec1953dab12cec4c139388081051"
        },
        "date": 1782327854797,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10",
            "value": 1264760,
            "unit": "ns/op\t  845419 B/op\t   12062 allocs/op",
            "extra": "9302 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10 - ns/op",
            "value": 1264760,
            "unit": "ns/op",
            "extra": "9302 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10 - B/op",
            "value": 845419,
            "unit": "B/op",
            "extra": "9302 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10 - allocs/op",
            "value": 12062,
            "unit": "allocs/op",
            "extra": "9302 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10",
            "value": 2732920,
            "unit": "ns/op\t 2453414 B/op\t   42362 allocs/op",
            "extra": "4406 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10 - ns/op",
            "value": 2732920,
            "unit": "ns/op",
            "extra": "4406 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10 - B/op",
            "value": 2453414,
            "unit": "B/op",
            "extra": "4406 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10 - allocs/op",
            "value": 42362,
            "unit": "allocs/op",
            "extra": "4406 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10",
            "value": 1875038,
            "unit": "ns/op\t 1370255 B/op\t   22061 allocs/op",
            "extra": "6416 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10 - ns/op",
            "value": 1875038,
            "unit": "ns/op",
            "extra": "6416 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10 - B/op",
            "value": 1370255,
            "unit": "B/op",
            "extra": "6416 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10 - allocs/op",
            "value": 22061,
            "unit": "allocs/op",
            "extra": "6416 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "arthursens2005@gmail.com",
            "name": "Arthur Silva Sens",
            "username": "ArthurSens"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "c8da505539d8ee31ccd9d7339b6dc523dd3de436",
          "message": "Merge pull request #73 from prometheus/deps-update/actions-setup-go-6.x\n\nUpdate actions/setup-go action to v6.5.0",
          "timestamp": "2026-06-25T09:51:47-03:00",
          "tree_id": "0fb0b5ccfaf39828d7bac9371d2d232bdcde5530",
          "url": "https://github.com/prometheus/opentelemetry-collector-bridge/commit/c8da505539d8ee31ccd9d7339b6dc523dd3de436"
        },
        "date": 1782391964447,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10",
            "value": 1301031,
            "unit": "ns/op\t  845412 B/op\t   12062 allocs/op",
            "extra": "9288 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10 - ns/op",
            "value": 1301031,
            "unit": "ns/op",
            "extra": "9288 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10 - B/op",
            "value": 845412,
            "unit": "B/op",
            "extra": "9288 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10 - allocs/op",
            "value": 12062,
            "unit": "allocs/op",
            "extra": "9288 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10",
            "value": 2923614,
            "unit": "ns/op\t 2453417 B/op\t   42362 allocs/op",
            "extra": "4230 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10 - ns/op",
            "value": 2923614,
            "unit": "ns/op",
            "extra": "4230 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10 - B/op",
            "value": 2453417,
            "unit": "B/op",
            "extra": "4230 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10 - allocs/op",
            "value": 42362,
            "unit": "allocs/op",
            "extra": "4230 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10",
            "value": 1939305,
            "unit": "ns/op\t 1370255 B/op\t   22061 allocs/op",
            "extra": "6274 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10 - ns/op",
            "value": 1939305,
            "unit": "ns/op",
            "extra": "6274 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10 - B/op",
            "value": 1370255,
            "unit": "B/op",
            "extra": "6274 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10 - allocs/op",
            "value": 22061,
            "unit": "allocs/op",
            "extra": "6274 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "arthursens2005@gmail.com",
            "name": "Arthur Silva Sens",
            "username": "ArthurSens"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "ec0b0a37f0c3a9d607e0855ea5a114a09a399660",
          "message": "Merge pull request #75 from kgeckhart/kgeckhart/default-scrape-interval-option\n\nfactory: add WithDefaultScrapeInterval option",
          "timestamp": "2026-06-26T15:22:56-03:00",
          "tree_id": "53a84bb61a9eda1399fc87c04b6ea3e9be0a7b9f",
          "url": "https://github.com/prometheus/opentelemetry-collector-bridge/commit/ec0b0a37f0c3a9d607e0855ea5a114a09a399660"
        },
        "date": 1782498231072,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10",
            "value": 1276666,
            "unit": "ns/op\t  845416 B/op\t   12062 allocs/op",
            "extra": "9447 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10 - ns/op",
            "value": 1276666,
            "unit": "ns/op",
            "extra": "9447 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10 - B/op",
            "value": 845416,
            "unit": "B/op",
            "extra": "9447 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10 - allocs/op",
            "value": 12062,
            "unit": "allocs/op",
            "extra": "9447 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10",
            "value": 2744202,
            "unit": "ns/op\t 2453410 B/op\t   42362 allocs/op",
            "extra": "4365 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10 - ns/op",
            "value": 2744202,
            "unit": "ns/op",
            "extra": "4365 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10 - B/op",
            "value": 2453410,
            "unit": "B/op",
            "extra": "4365 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10 - allocs/op",
            "value": 42362,
            "unit": "allocs/op",
            "extra": "4365 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10",
            "value": 1913727,
            "unit": "ns/op\t 1370257 B/op\t   22061 allocs/op",
            "extra": "6340 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10 - ns/op",
            "value": 1913727,
            "unit": "ns/op",
            "extra": "6340 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10 - B/op",
            "value": 1370257,
            "unit": "B/op",
            "extra": "6340 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10 - allocs/op",
            "value": 22061,
            "unit": "allocs/op",
            "extra": "6340 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "arthursens2005@gmail.com",
            "name": "Arthur Silva Sens",
            "username": "ArthurSens"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "f0ecd346eee90e907d2b041ea59b5901842dcb5f",
          "message": "Merge pull request #76 from prometheus/document-withdefaultscrapeinterval",
          "timestamp": "2026-06-29T12:03:35-03:00",
          "tree_id": "df9c31907cb3816845a221cecf17de2a1941e7b4",
          "url": "https://github.com/prometheus/opentelemetry-collector-bridge/commit/f0ecd346eee90e907d2b041ea59b5901842dcb5f"
        },
        "date": 1782745468742,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10",
            "value": 1282058,
            "unit": "ns/op\t  845418 B/op\t   12062 allocs/op",
            "extra": "9364 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10 - ns/op",
            "value": 1282058,
            "unit": "ns/op",
            "extra": "9364 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10 - B/op",
            "value": 845418,
            "unit": "B/op",
            "extra": "9364 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10 - allocs/op",
            "value": 12062,
            "unit": "allocs/op",
            "extra": "9364 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10",
            "value": 2687218,
            "unit": "ns/op\t 2453413 B/op\t   42362 allocs/op",
            "extra": "4418 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10 - ns/op",
            "value": 2687218,
            "unit": "ns/op",
            "extra": "4418 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10 - B/op",
            "value": 2453413,
            "unit": "B/op",
            "extra": "4418 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10 - allocs/op",
            "value": 42362,
            "unit": "allocs/op",
            "extra": "4418 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10",
            "value": 1893819,
            "unit": "ns/op\t 1370257 B/op\t   22061 allocs/op",
            "extra": "6205 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10 - ns/op",
            "value": 1893819,
            "unit": "ns/op",
            "extra": "6205 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10 - B/op",
            "value": 1370257,
            "unit": "B/op",
            "extra": "6205 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10 - allocs/op",
            "value": 22061,
            "unit": "allocs/op",
            "extra": "6205 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "arthursens2005@gmail.com",
            "name": "Arthur Silva Sens",
            "username": "ArthurSens"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "0a5202ae4f46c4ea0c206acba39d3ad6681c8071",
          "message": "Merge pull request #77 from prometheus/release-process",
          "timestamp": "2026-06-29T14:08:29-03:00",
          "tree_id": "a6c2c475ff078eba1e4fc9c66941d8921269eafb",
          "url": "https://github.com/prometheus/opentelemetry-collector-bridge/commit/0a5202ae4f46c4ea0c206acba39d3ad6681c8071"
        },
        "date": 1782752960564,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10",
            "value": 1261295,
            "unit": "ns/op\t  845413 B/op\t   12062 allocs/op",
            "extra": "9372 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10 - ns/op",
            "value": 1261295,
            "unit": "ns/op",
            "extra": "9372 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10 - B/op",
            "value": 845413,
            "unit": "B/op",
            "extra": "9372 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10 - allocs/op",
            "value": 12062,
            "unit": "allocs/op",
            "extra": "9372 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10",
            "value": 2743477,
            "unit": "ns/op\t 2453416 B/op\t   42362 allocs/op",
            "extra": "4381 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10 - ns/op",
            "value": 2743477,
            "unit": "ns/op",
            "extra": "4381 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10 - B/op",
            "value": 2453416,
            "unit": "B/op",
            "extra": "4381 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10 - allocs/op",
            "value": 42362,
            "unit": "allocs/op",
            "extra": "4381 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10",
            "value": 1877258,
            "unit": "ns/op\t 1370254 B/op\t   22061 allocs/op",
            "extra": "6417 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10 - ns/op",
            "value": 1877258,
            "unit": "ns/op",
            "extra": "6417 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10 - B/op",
            "value": 1370254,
            "unit": "B/op",
            "extra": "6417 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10 - allocs/op",
            "value": 22061,
            "unit": "allocs/op",
            "extra": "6417 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "arthursens2005@gmail.com",
            "name": "Arthur Silva Sens",
            "username": "ArthurSens"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "8b036c8441ad89e5dee88b8344836fff2b164d45",
          "message": "Merge pull request #78 from prometheus/deps-update/golangci-golangci-lint-action-9.x",
          "timestamp": "2026-06-29T14:25:11-03:00",
          "tree_id": "c6dcfb03ede03e1f4126b8e373bdc85b13c0f552",
          "url": "https://github.com/prometheus/opentelemetry-collector-bridge/commit/8b036c8441ad89e5dee88b8344836fff2b164d45"
        },
        "date": 1782753965103,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10",
            "value": 1197104,
            "unit": "ns/op\t  845411 B/op\t   12062 allocs/op",
            "extra": "10000 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10 - ns/op",
            "value": 1197104,
            "unit": "ns/op",
            "extra": "10000 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10 - B/op",
            "value": 845411,
            "unit": "B/op",
            "extra": "10000 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10 - allocs/op",
            "value": 12062,
            "unit": "allocs/op",
            "extra": "10000 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10",
            "value": 2636159,
            "unit": "ns/op\t 2453409 B/op\t   42362 allocs/op",
            "extra": "4531 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10 - ns/op",
            "value": 2636159,
            "unit": "ns/op",
            "extra": "4531 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10 - B/op",
            "value": 2453409,
            "unit": "B/op",
            "extra": "4531 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10 - allocs/op",
            "value": 42362,
            "unit": "allocs/op",
            "extra": "4531 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10",
            "value": 1805747,
            "unit": "ns/op\t 1370250 B/op\t   22061 allocs/op",
            "extra": "6618 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10 - ns/op",
            "value": 1805747,
            "unit": "ns/op",
            "extra": "6618 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10 - B/op",
            "value": 1370250,
            "unit": "B/op",
            "extra": "6618 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10 - allocs/op",
            "value": 22061,
            "unit": "allocs/op",
            "extra": "6618 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "prometheus-team@googlegroups.com",
            "name": "PrometheusBot",
            "username": "prombot"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "d82608583e3d0bfdecc8f52a1d03e604958883a4",
          "message": "Update common Prometheus files (#80)\n\nSigned-off-by: prombot <prometheus-team@googlegroups.com>",
          "timestamp": "2026-07-04T14:23:59+02:00",
          "tree_id": "4105e6366be1204e1ed246245ef87c114cb66229",
          "url": "https://github.com/prometheus/opentelemetry-collector-bridge/commit/d82608583e3d0bfdecc8f52a1d03e604958883a4"
        },
        "date": 1783167897165,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10",
            "value": 1285450,
            "unit": "ns/op\t  845416 B/op\t   12062 allocs/op",
            "extra": "9260 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10 - ns/op",
            "value": 1285450,
            "unit": "ns/op",
            "extra": "9260 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10 - B/op",
            "value": 845416,
            "unit": "B/op",
            "extra": "9260 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10 - allocs/op",
            "value": 12062,
            "unit": "allocs/op",
            "extra": "9260 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10",
            "value": 2760710,
            "unit": "ns/op\t 2453418 B/op\t   42362 allocs/op",
            "extra": "4290 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10 - ns/op",
            "value": 2760710,
            "unit": "ns/op",
            "extra": "4290 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10 - B/op",
            "value": 2453418,
            "unit": "B/op",
            "extra": "4290 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10 - allocs/op",
            "value": 42362,
            "unit": "allocs/op",
            "extra": "4290 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10",
            "value": 1867605,
            "unit": "ns/op\t 1370255 B/op\t   22061 allocs/op",
            "extra": "6417 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10 - ns/op",
            "value": 1867605,
            "unit": "ns/op",
            "extra": "6417 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10 - B/op",
            "value": 1370255,
            "unit": "B/op",
            "extra": "6417 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10 - allocs/op",
            "value": 22061,
            "unit": "allocs/op",
            "extra": "6417 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "arthursens2005@gmail.com",
            "name": "Arthur Silva Sens",
            "username": "ArthurSens"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "e495c7c0b3b0de8069d2492055fe5ddd92cd80b5",
          "message": "Merge pull request #81 from prometheus/deps-update/opentelemetry-go-dependencies\n\nUpdate OpenTelemetry Go dependencies",
          "timestamp": "2026-07-08T08:15:14+09:00",
          "tree_id": "ef90bd2082adf2d1c7103fb6566cbd5f4a370fc6",
          "url": "https://github.com/prometheus/opentelemetry-collector-bridge/commit/e495c7c0b3b0de8069d2492055fe5ddd92cd80b5"
        },
        "date": 1783466188406,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10",
            "value": 1194126,
            "unit": "ns/op\t  845415 B/op\t   12062 allocs/op",
            "extra": "9980 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10 - ns/op",
            "value": 1194126,
            "unit": "ns/op",
            "extra": "9980 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10 - B/op",
            "value": 845415,
            "unit": "B/op",
            "extra": "9980 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10 - allocs/op",
            "value": 12062,
            "unit": "allocs/op",
            "extra": "9980 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10",
            "value": 2643525,
            "unit": "ns/op\t 2453413 B/op\t   42362 allocs/op",
            "extra": "4500 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10 - ns/op",
            "value": 2643525,
            "unit": "ns/op",
            "extra": "4500 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10 - B/op",
            "value": 2453413,
            "unit": "B/op",
            "extra": "4500 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10 - allocs/op",
            "value": 42362,
            "unit": "allocs/op",
            "extra": "4500 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10",
            "value": 1808532,
            "unit": "ns/op\t 1370258 B/op\t   22061 allocs/op",
            "extra": "6621 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10 - ns/op",
            "value": 1808532,
            "unit": "ns/op",
            "extra": "6621 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10 - B/op",
            "value": 1370258,
            "unit": "B/op",
            "extra": "6621 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10 - allocs/op",
            "value": 22061,
            "unit": "allocs/op",
            "extra": "6621 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "arthursens2005@gmail.com",
            "name": "Arthur Silva Sens",
            "username": "ArthurSens"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "612ac323e9a213e6d2b8c9b00c30174e1efb592c",
          "message": "Merge pull request #82 from prombot/repo_sync\n\nSynchronize common files from prometheus/prometheus",
          "timestamp": "2026-07-15T18:31:25+09:00",
          "tree_id": "a4a28195ffd4edee4c7058d1b29a9e1926967b3c",
          "url": "https://github.com/prometheus/opentelemetry-collector-bridge/commit/612ac323e9a213e6d2b8c9b00c30174e1efb592c"
        },
        "date": 1784107965735,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10",
            "value": 1292048,
            "unit": "ns/op\t  845415 B/op\t   12062 allocs/op",
            "extra": "9247 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10 - ns/op",
            "value": 1292048,
            "unit": "ns/op",
            "extra": "9247 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10 - B/op",
            "value": 845415,
            "unit": "B/op",
            "extra": "9247 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10 - allocs/op",
            "value": 12062,
            "unit": "allocs/op",
            "extra": "9247 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10",
            "value": 2790215,
            "unit": "ns/op\t 2453417 B/op\t   42362 allocs/op",
            "extra": "4360 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10 - ns/op",
            "value": 2790215,
            "unit": "ns/op",
            "extra": "4360 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10 - B/op",
            "value": 2453417,
            "unit": "B/op",
            "extra": "4360 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10 - allocs/op",
            "value": 42362,
            "unit": "allocs/op",
            "extra": "4360 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10",
            "value": 1936814,
            "unit": "ns/op\t 1370257 B/op\t   22061 allocs/op",
            "extra": "6237 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10 - ns/op",
            "value": 1936814,
            "unit": "ns/op",
            "extra": "6237 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10 - B/op",
            "value": 1370257,
            "unit": "B/op",
            "extra": "6237 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10 - allocs/op",
            "value": 22061,
            "unit": "allocs/op",
            "extra": "6237 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "prometheus-team@googlegroups.com",
            "name": "PrometheusBot",
            "username": "prombot"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "806d63a773a2c3857df78052ff3458184d25f05e",
          "message": "Update common Prometheus files (#83)\n\nSigned-off-by: prombot <prometheus-team@googlegroups.com>",
          "timestamp": "2026-07-19T11:50:22+02:00",
          "tree_id": "2b52920b54048b8dd34e3bed119de0d44b2416fc",
          "url": "https://github.com/prometheus/opentelemetry-collector-bridge/commit/806d63a773a2c3857df78052ff3458184d25f05e"
        },
        "date": 1784454674146,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10",
            "value": 1158459,
            "unit": "ns/op\t  845416 B/op\t   12062 allocs/op",
            "extra": "10000 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10 - ns/op",
            "value": 1158459,
            "unit": "ns/op",
            "extra": "10000 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10 - B/op",
            "value": 845416,
            "unit": "B/op",
            "extra": "10000 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10 - allocs/op",
            "value": 12062,
            "unit": "allocs/op",
            "extra": "10000 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10",
            "value": 2638005,
            "unit": "ns/op\t 2453406 B/op\t   42362 allocs/op",
            "extra": "4508 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10 - ns/op",
            "value": 2638005,
            "unit": "ns/op",
            "extra": "4508 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10 - B/op",
            "value": 2453406,
            "unit": "B/op",
            "extra": "4508 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10 - allocs/op",
            "value": 42362,
            "unit": "allocs/op",
            "extra": "4508 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10",
            "value": 1768596,
            "unit": "ns/op\t 1370251 B/op\t   22061 allocs/op",
            "extra": "6640 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10 - ns/op",
            "value": 1768596,
            "unit": "ns/op",
            "extra": "6640 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10 - B/op",
            "value": 1370251,
            "unit": "B/op",
            "extra": "6640 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10 - allocs/op",
            "value": 22061,
            "unit": "allocs/op",
            "extra": "6640 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "arthursens2005@gmail.com",
            "name": "Arthur Silva Sens",
            "username": "ArthurSens"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "853562967c1840dad6743c47e0885ba1b6fbd207",
          "message": "Merge pull request #84 from prometheus/deps-update/actions-checkout-6.x\n\nUpdate actions/checkout action to v6.1.0",
          "timestamp": "2026-08-04T12:05:16-03:00",
          "tree_id": "0f6a608c6500cb6aec0815d029e5adea70e5c423",
          "url": "https://github.com/prometheus/opentelemetry-collector-bridge/commit/853562967c1840dad6743c47e0885ba1b6fbd207"
        },
        "date": 1785855997700,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10",
            "value": 886299,
            "unit": "ns/op\t  845409 B/op\t   12062 allocs/op",
            "extra": "13496 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10 - ns/op",
            "value": 886299,
            "unit": "ns/op",
            "extra": "13496 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10 - B/op",
            "value": 845409,
            "unit": "B/op",
            "extra": "13496 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10 - allocs/op",
            "value": 12062,
            "unit": "allocs/op",
            "extra": "13496 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10",
            "value": 2080177,
            "unit": "ns/op\t 2453402 B/op\t   42362 allocs/op",
            "extra": "5758 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10 - ns/op",
            "value": 2080177,
            "unit": "ns/op",
            "extra": "5758 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10 - B/op",
            "value": 2453402,
            "unit": "B/op",
            "extra": "5758 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10 - allocs/op",
            "value": 42362,
            "unit": "allocs/op",
            "extra": "5758 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10",
            "value": 1419990,
            "unit": "ns/op\t 1370252 B/op\t   22061 allocs/op",
            "extra": "8678 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10 - ns/op",
            "value": 1419990,
            "unit": "ns/op",
            "extra": "8678 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10 - B/op",
            "value": 1370252,
            "unit": "B/op",
            "extra": "8678 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10 - allocs/op",
            "value": 22061,
            "unit": "allocs/op",
            "extra": "8678 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "arthursens2005@gmail.com",
            "name": "Arthur Silva Sens",
            "username": "ArthurSens"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "9ceb854a39d5b49d9a13bb18c3d52e51b50d4713",
          "message": "Merge pull request #85 from prometheus/deps-update/opentelemetry-go-dependencies\n\nUpdate OpenTelemetry Go dependencies",
          "timestamp": "2026-08-05T13:30:01-03:00",
          "tree_id": "10c97d289a7b9c9100abf9ef891c64f44fc8f995",
          "url": "https://github.com/prometheus/opentelemetry-collector-bridge/commit/9ceb854a39d5b49d9a13bb18c3d52e51b50d4713"
        },
        "date": 1785947479831,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10",
            "value": 1277322,
            "unit": "ns/op\t  845465 B/op\t   12063 allocs/op",
            "extra": "9438 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10 - ns/op",
            "value": 1277322,
            "unit": "ns/op",
            "extra": "9438 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10 - B/op",
            "value": 845465,
            "unit": "B/op",
            "extra": "9438 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10 - allocs/op",
            "value": 12063,
            "unit": "allocs/op",
            "extra": "9438 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10",
            "value": 2829035,
            "unit": "ns/op\t 2453462 B/op\t   42363 allocs/op",
            "extra": "4440 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10 - ns/op",
            "value": 2829035,
            "unit": "ns/op",
            "extra": "4440 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10 - B/op",
            "value": 2453462,
            "unit": "B/op",
            "extra": "4440 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10 - allocs/op",
            "value": 42363,
            "unit": "allocs/op",
            "extra": "4440 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10",
            "value": 1899688,
            "unit": "ns/op\t 1370300 B/op\t   22062 allocs/op",
            "extra": "6136 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10 - ns/op",
            "value": 1899688,
            "unit": "ns/op",
            "extra": "6136 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10 - B/op",
            "value": 1370300,
            "unit": "B/op",
            "extra": "6136 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10 - allocs/op",
            "value": 22062,
            "unit": "allocs/op",
            "extra": "6136 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "arthursens2005@gmail.com",
            "name": "Arthur Silva Sens",
            "username": "ArthurSens"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "72d2b880dc61509536a41c7ae228572ef69e3256",
          "message": "Merge pull request #86 from prombot/repo_sync\n\nSynchronize common files from prometheus/prometheus",
          "timestamp": "2026-08-07T15:15:44-03:00",
          "tree_id": "08eec68e479bd6cc8b0f44e10c9abfd0d1f8d969",
          "url": "https://github.com/prometheus/opentelemetry-collector-bridge/commit/72d2b880dc61509536a41c7ae228572ef69e3256"
        },
        "date": 1786126607846,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10",
            "value": 1195934,
            "unit": "ns/op\t  845462 B/op\t   12063 allocs/op",
            "extra": "9914 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10 - ns/op",
            "value": 1195934,
            "unit": "ns/op",
            "extra": "9914 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10 - B/op",
            "value": 845462,
            "unit": "B/op",
            "extra": "9914 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10 - allocs/op",
            "value": 12063,
            "unit": "allocs/op",
            "extra": "9914 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10",
            "value": 2665606,
            "unit": "ns/op\t 2453465 B/op\t   42363 allocs/op",
            "extra": "4512 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10 - ns/op",
            "value": 2665606,
            "unit": "ns/op",
            "extra": "4512 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10 - B/op",
            "value": 2453465,
            "unit": "B/op",
            "extra": "4512 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10 - allocs/op",
            "value": 42363,
            "unit": "allocs/op",
            "extra": "4512 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10",
            "value": 1816816,
            "unit": "ns/op\t 1370304 B/op\t   22062 allocs/op",
            "extra": "6712 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10 - ns/op",
            "value": 1816816,
            "unit": "ns/op",
            "extra": "6712 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10 - B/op",
            "value": 1370304,
            "unit": "B/op",
            "extra": "6712 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10 - allocs/op",
            "value": 22062,
            "unit": "allocs/op",
            "extra": "6712 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "arthursens2005@gmail.com",
            "name": "Arthur Silva Sens",
            "username": "ArthurSens"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "9e656d141d9830db1efdaf710aaabffe830075d8",
          "message": "Merge pull request #87 from prometheus/deps-update/opentelemetry-go-dependencies\n\nUpdate OpenTelemetry Go dependencies",
          "timestamp": "2026-08-18T09:50:08-03:00",
          "tree_id": "969b829b2f1e94bbd0c089f110141637cfd8d8b0",
          "url": "https://github.com/prometheus/opentelemetry-collector-bridge/commit/9e656d141d9830db1efdaf710aaabffe830075d8"
        },
        "date": 1787057489358,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10",
            "value": 939513,
            "unit": "ns/op\t  845458 B/op\t   12063 allocs/op",
            "extra": "12734 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10 - ns/op",
            "value": 939513,
            "unit": "ns/op",
            "extra": "12734 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10 - B/op",
            "value": 845458,
            "unit": "B/op",
            "extra": "12734 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10 - allocs/op",
            "value": 12063,
            "unit": "allocs/op",
            "extra": "12734 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10",
            "value": 2067722,
            "unit": "ns/op\t 2453462 B/op\t   42363 allocs/op",
            "extra": "5544 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10 - ns/op",
            "value": 2067722,
            "unit": "ns/op",
            "extra": "5544 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10 - B/op",
            "value": 2453462,
            "unit": "B/op",
            "extra": "5544 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10 - allocs/op",
            "value": 42363,
            "unit": "allocs/op",
            "extra": "5544 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10",
            "value": 1409448,
            "unit": "ns/op\t 1370305 B/op\t   22062 allocs/op",
            "extra": "8538 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10 - ns/op",
            "value": 1409448,
            "unit": "ns/op",
            "extra": "8538 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10 - B/op",
            "value": 1370305,
            "unit": "B/op",
            "extra": "8538 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10 - allocs/op",
            "value": 22062,
            "unit": "allocs/op",
            "extra": "8538 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "arthursens2005@gmail.com",
            "name": "Arthur Silva Sens",
            "username": "ArthurSens"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "4e414f22fd8edefaf0a181b50aa55af62d3638d3",
          "message": "Merge pull request #20 from prometheus/deps-update/golang-1.x\n\nUpdate golang Docker tag to v1.27.0",
          "timestamp": "2026-08-25T16:01:17-03:00",
          "tree_id": "a6d0a651a642fed3682c88df71652b0ef008dcaf",
          "url": "https://github.com/prometheus/opentelemetry-collector-bridge/commit/4e414f22fd8edefaf0a181b50aa55af62d3638d3"
        },
        "date": 1787684557077,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10",
            "value": 1280846,
            "unit": "ns/op\t  845461 B/op\t   12063 allocs/op",
            "extra": "9436 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10 - ns/op",
            "value": 1280846,
            "unit": "ns/op",
            "extra": "9436 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10 - B/op",
            "value": 845461,
            "unit": "B/op",
            "extra": "9436 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10 - allocs/op",
            "value": 12063,
            "unit": "allocs/op",
            "extra": "9436 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10",
            "value": 2776735,
            "unit": "ns/op\t 2453466 B/op\t   42363 allocs/op",
            "extra": "4304 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10 - ns/op",
            "value": 2776735,
            "unit": "ns/op",
            "extra": "4304 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10 - B/op",
            "value": 2453466,
            "unit": "B/op",
            "extra": "4304 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10 - allocs/op",
            "value": 42363,
            "unit": "allocs/op",
            "extra": "4304 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10",
            "value": 1893759,
            "unit": "ns/op\t 1370302 B/op\t   22062 allocs/op",
            "extra": "6278 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10 - ns/op",
            "value": 1893759,
            "unit": "ns/op",
            "extra": "6278 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10 - B/op",
            "value": 1370302,
            "unit": "B/op",
            "extra": "6278 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10 - allocs/op",
            "value": 22062,
            "unit": "allocs/op",
            "extra": "6278 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "arthursens2005@gmail.com",
            "name": "Arthur Silva Sens",
            "username": "ArthurSens"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "fa248fe26b50d4c881d7d0b392dcb330bdeb66fa",
          "message": "Merge pull request #88 from prometheus/deps-update/opentelemetry-go-dependencies\n\nUpdate OpenTelemetry Go dependencies",
          "timestamp": "2026-08-26T14:16:08-03:00",
          "tree_id": "558a94a8ed51a9c735279bccb02ca476c0ac819c",
          "url": "https://github.com/prometheus/opentelemetry-collector-bridge/commit/fa248fe26b50d4c881d7d0b392dcb330bdeb66fa"
        },
        "date": 1787764703656,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10",
            "value": 1199522,
            "unit": "ns/op\t  845463 B/op\t   12063 allocs/op",
            "extra": "9919 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10 - ns/op",
            "value": 1199522,
            "unit": "ns/op",
            "extra": "9919 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10 - B/op",
            "value": 845463,
            "unit": "B/op",
            "extra": "9919 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10 - allocs/op",
            "value": 12063,
            "unit": "allocs/op",
            "extra": "9919 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10",
            "value": 2800822,
            "unit": "ns/op\t 2453458 B/op\t   42363 allocs/op",
            "extra": "4269 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10 - ns/op",
            "value": 2800822,
            "unit": "ns/op",
            "extra": "4269 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10 - B/op",
            "value": 2453458,
            "unit": "B/op",
            "extra": "4269 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10 - allocs/op",
            "value": 42363,
            "unit": "allocs/op",
            "extra": "4269 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10",
            "value": 1853365,
            "unit": "ns/op\t 1370302 B/op\t   22062 allocs/op",
            "extra": "6403 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10 - ns/op",
            "value": 1853365,
            "unit": "ns/op",
            "extra": "6403 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10 - B/op",
            "value": 1370302,
            "unit": "B/op",
            "extra": "6403 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10 - allocs/op",
            "value": 22062,
            "unit": "allocs/op",
            "extra": "6403 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "arthursens2005@gmail.com",
            "name": "Arthur Silva Sens",
            "username": "ArthurSens"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "8c3a883c6345e5c235a848770f08d44a91144053",
          "message": "Merge pull request #19 from prometheus/deps-update/go-1.x\n\nUpdate dependency go to 1.27.x",
          "timestamp": "2026-08-30T09:58:43-03:00",
          "tree_id": "021fb2f557cce4fa12ea4a2cec34472b8f0a1394",
          "url": "https://github.com/prometheus/opentelemetry-collector-bridge/commit/8c3a883c6345e5c235a848770f08d44a91144053"
        },
        "date": 1788094801671,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10",
            "value": 1184544,
            "unit": "ns/op\t  845461 B/op\t   12063 allocs/op",
            "extra": "10000 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10 - ns/op",
            "value": 1184544,
            "unit": "ns/op",
            "extra": "10000 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10 - B/op",
            "value": 845461,
            "unit": "B/op",
            "extra": "10000 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10 - allocs/op",
            "value": 12063,
            "unit": "allocs/op",
            "extra": "10000 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10",
            "value": 2514620,
            "unit": "ns/op\t 2453454 B/op\t   42363 allocs/op",
            "extra": "4849 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10 - ns/op",
            "value": 2514620,
            "unit": "ns/op",
            "extra": "4849 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10 - B/op",
            "value": 2453454,
            "unit": "B/op",
            "extra": "4849 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10 - allocs/op",
            "value": 42363,
            "unit": "allocs/op",
            "extra": "4849 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10",
            "value": 1790869,
            "unit": "ns/op\t 1370303 B/op\t   22062 allocs/op",
            "extra": "6762 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10 - ns/op",
            "value": 1790869,
            "unit": "ns/op",
            "extra": "6762 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10 - B/op",
            "value": 1370303,
            "unit": "B/op",
            "extra": "6762 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10 - allocs/op",
            "value": 22062,
            "unit": "allocs/op",
            "extra": "6762 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "arthursens2005@gmail.com",
            "name": "Arthur Silva Sens",
            "username": "ArthurSens"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "5c5edaaa4116d13cac03ad65fd3bd4ec051db51b",
          "message": "Merge pull request #89 from prometheus/deps-update/opentelemetry-go-dependencies\n\nUpdate OpenTelemetry Go dependencies",
          "timestamp": "2026-09-02T17:37:56+02:00",
          "tree_id": "a84cd0295915549d4cb78b61de02d722192ebe04",
          "url": "https://github.com/prometheus/opentelemetry-collector-bridge/commit/5c5edaaa4116d13cac03ad65fd3bd4ec051db51b"
        },
        "date": 1788363558347,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10",
            "value": 1169244,
            "unit": "ns/op\t  845464 B/op\t   12063 allocs/op",
            "extra": "10000 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10 - ns/op",
            "value": 1169244,
            "unit": "ns/op",
            "extra": "10000 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10 - B/op",
            "value": 845464,
            "unit": "B/op",
            "extra": "10000 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10 - allocs/op",
            "value": 12063,
            "unit": "allocs/op",
            "extra": "10000 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10",
            "value": 2667725,
            "unit": "ns/op\t 2453457 B/op\t   42363 allocs/op",
            "extra": "4550 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10 - ns/op",
            "value": 2667725,
            "unit": "ns/op",
            "extra": "4550 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10 - B/op",
            "value": 2453457,
            "unit": "B/op",
            "extra": "4550 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10 - allocs/op",
            "value": 42363,
            "unit": "allocs/op",
            "extra": "4550 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10",
            "value": 1782077,
            "unit": "ns/op\t 1370300 B/op\t   22062 allocs/op",
            "extra": "6759 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10 - ns/op",
            "value": 1782077,
            "unit": "ns/op",
            "extra": "6759 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10 - B/op",
            "value": 1370300,
            "unit": "B/op",
            "extra": "6759 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10 - allocs/op",
            "value": 22062,
            "unit": "allocs/op",
            "extra": "6759 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "arthursens2005@gmail.com",
            "name": "Arthur Silva Sens",
            "username": "ArthurSens"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "74a9eb30301c02417a8a3a6da205501b124ce563",
          "message": "Merge pull request #90 from prometheus/deps-update/golang-1.x\n\nUpdate golang Docker tag to v1.27.1",
          "timestamp": "2026-09-02T17:42:36+02:00",
          "tree_id": "3529b4250e2f44505af931a8500375f4a6e92b42",
          "url": "https://github.com/prometheus/opentelemetry-collector-bridge/commit/74a9eb30301c02417a8a3a6da205501b124ce563"
        },
        "date": 1788363814823,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10",
            "value": 1180107,
            "unit": "ns/op\t  845462 B/op\t   12063 allocs/op",
            "extra": "10000 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10 - ns/op",
            "value": 1180107,
            "unit": "ns/op",
            "extra": "10000 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10 - B/op",
            "value": 845462,
            "unit": "B/op",
            "extra": "10000 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10 - allocs/op",
            "value": 12063,
            "unit": "allocs/op",
            "extra": "10000 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10",
            "value": 2617561,
            "unit": "ns/op\t 2453447 B/op\t   42363 allocs/op",
            "extra": "4597 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10 - ns/op",
            "value": 2617561,
            "unit": "ns/op",
            "extra": "4597 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10 - B/op",
            "value": 2453447,
            "unit": "B/op",
            "extra": "4597 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10 - allocs/op",
            "value": 42363,
            "unit": "allocs/op",
            "extra": "4597 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10",
            "value": 1799114,
            "unit": "ns/op\t 1370301 B/op\t   22062 allocs/op",
            "extra": "6721 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10 - ns/op",
            "value": 1799114,
            "unit": "ns/op",
            "extra": "6721 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10 - B/op",
            "value": 1370301,
            "unit": "B/op",
            "extra": "6721 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10 - allocs/op",
            "value": 22062,
            "unit": "allocs/op",
            "extra": "6721 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "arthursens2005@gmail.com",
            "name": "Arthur Silva Sens",
            "username": "ArthurSens"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "1d9350804f108b9c4976e333726d91facb54401a",
          "message": "Merge pull request #91 from prombot/repo_sync\n\nSynchronize common files from prometheus/prometheus",
          "timestamp": "2026-09-06T08:44:04-03:00",
          "tree_id": "6f7f17b6dd5c9f7ef39400637a82a44756dac0b0",
          "url": "https://github.com/prometheus/opentelemetry-collector-bridge/commit/1d9350804f108b9c4976e333726d91facb54401a"
        },
        "date": 1788695103886,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10",
            "value": 1330475,
            "unit": "ns/op\t  845462 B/op\t   12063 allocs/op",
            "extra": "9390 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10 - ns/op",
            "value": 1330475,
            "unit": "ns/op",
            "extra": "9390 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10 - B/op",
            "value": 845462,
            "unit": "B/op",
            "extra": "9390 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10 - allocs/op",
            "value": 12063,
            "unit": "allocs/op",
            "extra": "9390 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10",
            "value": 2810692,
            "unit": "ns/op\t 2453460 B/op\t   42363 allocs/op",
            "extra": "4190 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10 - ns/op",
            "value": 2810692,
            "unit": "ns/op",
            "extra": "4190 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10 - B/op",
            "value": 2453460,
            "unit": "B/op",
            "extra": "4190 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10 - allocs/op",
            "value": 42363,
            "unit": "allocs/op",
            "extra": "4190 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10",
            "value": 1980117,
            "unit": "ns/op\t 1370294 B/op\t   22062 allocs/op",
            "extra": "6192 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10 - ns/op",
            "value": 1980117,
            "unit": "ns/op",
            "extra": "6192 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10 - B/op",
            "value": 1370294,
            "unit": "B/op",
            "extra": "6192 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10 - allocs/op",
            "value": 22062,
            "unit": "allocs/op",
            "extra": "6192 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "arthursens2005@gmail.com",
            "name": "Arthur Silva Sens",
            "username": "ArthurSens"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "7055552a2404d55923ba0bdd7f2a0048b58166e1",
          "message": "Merge pull request #92 from prombot/repo_sync\n\nSynchronize common files from prometheus/prometheus",
          "timestamp": "2026-09-08T11:20:02-03:00",
          "tree_id": "511cbcc3e460a018c01613c4172dd2eb1dc0eb73",
          "url": "https://github.com/prometheus/opentelemetry-collector-bridge/commit/7055552a2404d55923ba0bdd7f2a0048b58166e1"
        },
        "date": 1788877262717,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10",
            "value": 1286044,
            "unit": "ns/op\t  845462 B/op\t   12063 allocs/op",
            "extra": "9590 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10 - ns/op",
            "value": 1286044,
            "unit": "ns/op",
            "extra": "9590 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10 - B/op",
            "value": 845462,
            "unit": "B/op",
            "extra": "9590 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10 - allocs/op",
            "value": 12063,
            "unit": "allocs/op",
            "extra": "9590 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10",
            "value": 2662683,
            "unit": "ns/op\t 2453447 B/op\t   42363 allocs/op",
            "extra": "4485 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10 - ns/op",
            "value": 2662683,
            "unit": "ns/op",
            "extra": "4485 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10 - B/op",
            "value": 2453447,
            "unit": "B/op",
            "extra": "4485 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10 - allocs/op",
            "value": 42363,
            "unit": "allocs/op",
            "extra": "4485 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10",
            "value": 1905893,
            "unit": "ns/op\t 1370295 B/op\t   22062 allocs/op",
            "extra": "6243 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10 - ns/op",
            "value": 1905893,
            "unit": "ns/op",
            "extra": "6243 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10 - B/op",
            "value": 1370295,
            "unit": "B/op",
            "extra": "6243 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10 - allocs/op",
            "value": 22062,
            "unit": "allocs/op",
            "extra": "6243 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "arthursens2005@gmail.com",
            "name": "Arthur Silva Sens",
            "username": "ArthurSens"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "4edf6e9c6c08e4666af3e0cf2550837205839700",
          "message": "Merge pull request #79 from prometheus/staleness-tracking\n\nIntroduce staleness tracking",
          "timestamp": "2026-09-09T14:47:55-03:00",
          "tree_id": "b3f3bdbf0222e39d61d4ef9346a3d8ef2a20e5df",
          "url": "https://github.com/prometheus/opentelemetry-collector-bridge/commit/4edf6e9c6c08e4666af3e0cf2550837205839700"
        },
        "date": 1788976137663,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10",
            "value": 2532651,
            "unit": "ns/op\t 1968201 B/op\t   21798 allocs/op",
            "extra": "4803 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10 - ns/op",
            "value": 2532651,
            "unit": "ns/op",
            "extra": "4803 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10 - B/op",
            "value": 1968201,
            "unit": "B/op",
            "extra": "4803 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10 - allocs/op",
            "value": 21798,
            "unit": "allocs/op",
            "extra": "4803 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10",
            "value": 3795313,
            "unit": "ns/op\t 3593806 B/op\t   52098 allocs/op",
            "extra": "3182 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10 - ns/op",
            "value": 3795313,
            "unit": "ns/op",
            "extra": "3182 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10 - B/op",
            "value": 3593806,
            "unit": "B/op",
            "extra": "3182 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10 - allocs/op",
            "value": 52098,
            "unit": "allocs/op",
            "extra": "3182 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10",
            "value": 3046649,
            "unit": "ns/op\t 2489926 B/op\t   31764 allocs/op",
            "extra": "3943 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10 - ns/op",
            "value": 3046649,
            "unit": "ns/op",
            "extra": "3943 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10 - B/op",
            "value": 2489926,
            "unit": "B/op",
            "extra": "3943 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10 - allocs/op",
            "value": 31764,
            "unit": "allocs/op",
            "extra": "3943 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "arthursens2005@gmail.com",
            "name": "Arthur Silva Sens",
            "username": "ArthurSens"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "a4fc0fd65f5cfce0a22a4d80401a92c209344873",
          "message": "Merge pull request #93 from prometheus/revert-79-staleness-tracking\n\nRevert \"Introduce staleness tracking\"",
          "timestamp": "2026-09-09T15:00:07-03:00",
          "tree_id": "511cbcc3e460a018c01613c4172dd2eb1dc0eb73",
          "url": "https://github.com/prometheus/opentelemetry-collector-bridge/commit/a4fc0fd65f5cfce0a22a4d80401a92c209344873"
        },
        "date": 1788976872061,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10",
            "value": 1038359,
            "unit": "ns/op\t  845463 B/op\t   12063 allocs/op",
            "extra": "10000 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10 - ns/op",
            "value": 1038359,
            "unit": "ns/op",
            "extra": "10000 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10 - B/op",
            "value": 845463,
            "unit": "B/op",
            "extra": "10000 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10 - allocs/op",
            "value": 12063,
            "unit": "allocs/op",
            "extra": "10000 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10",
            "value": 2273333,
            "unit": "ns/op\t 2453461 B/op\t   42363 allocs/op",
            "extra": "5223 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10 - ns/op",
            "value": 2273333,
            "unit": "ns/op",
            "extra": "5223 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10 - B/op",
            "value": 2453461,
            "unit": "B/op",
            "extra": "5223 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10 - allocs/op",
            "value": 42363,
            "unit": "allocs/op",
            "extra": "5223 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10",
            "value": 1558061,
            "unit": "ns/op\t 1370303 B/op\t   22062 allocs/op",
            "extra": "7630 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10 - ns/op",
            "value": 1558061,
            "unit": "ns/op",
            "extra": "7630 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10 - B/op",
            "value": 1370303,
            "unit": "B/op",
            "extra": "7630 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10 - allocs/op",
            "value": 22062,
            "unit": "allocs/op",
            "extra": "7630 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "arthursens2005@gmail.com",
            "name": "Arthur Silva Sens",
            "username": "ArthurSens"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "acc57db951abcf696b1331e1dc0bd5288f476df7",
          "message": "Merge pull request #95 from prometheus/deps-update/opentelemetry-go-dependencies\n\nUpdate OpenTelemetry Go dependencies",
          "timestamp": "2026-09-15T11:16:31-03:00",
          "tree_id": "cb6866e69b35ead7631eaccb5931662cdcb00914",
          "url": "https://github.com/prometheus/opentelemetry-collector-bridge/commit/acc57db951abcf696b1331e1dc0bd5288f476df7"
        },
        "date": 1789484020210,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10",
            "value": 647874,
            "unit": "ns/op\t  845455 B/op\t   12063 allocs/op",
            "extra": "18718 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10 - ns/op",
            "value": 647874,
            "unit": "ns/op",
            "extra": "18718 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10 - B/op",
            "value": 845455,
            "unit": "B/op",
            "extra": "18718 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10 - allocs/op",
            "value": 12063,
            "unit": "allocs/op",
            "extra": "18718 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10",
            "value": 1451280,
            "unit": "ns/op\t 2453459 B/op\t   42363 allocs/op",
            "extra": "8180 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10 - ns/op",
            "value": 1451280,
            "unit": "ns/op",
            "extra": "8180 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10 - B/op",
            "value": 2453459,
            "unit": "B/op",
            "extra": "8180 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10 - allocs/op",
            "value": 42363,
            "unit": "allocs/op",
            "extra": "8180 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10",
            "value": 958924,
            "unit": "ns/op\t 1370300 B/op\t   22062 allocs/op",
            "extra": "12429 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10 - ns/op",
            "value": 958924,
            "unit": "ns/op",
            "extra": "12429 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10 - B/op",
            "value": 1370300,
            "unit": "B/op",
            "extra": "12429 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10 - allocs/op",
            "value": 22062,
            "unit": "allocs/op",
            "extra": "12429 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "arthursens2005@gmail.com",
            "name": "Arthur Silva Sens",
            "username": "ArthurSens"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "9ed64cdffe35da3475853ccdb3223fb010c33846",
          "message": "Merge pull request #96 from prometheus/deps-update/opentelemetry-go-dependencies",
          "timestamp": "2026-09-28T20:34:08-03:00",
          "tree_id": "a4ba7d97bc23ff230b8bad1ee334213c1ba01bf3",
          "url": "https://github.com/prometheus/opentelemetry-collector-bridge/commit/9ed64cdffe35da3475853ccdb3223fb010c33846"
        },
        "date": 1790638532744,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10",
            "value": 1279757,
            "unit": "ns/op\t  845464 B/op\t   12063 allocs/op",
            "extra": "9274 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10 - ns/op",
            "value": 1279757,
            "unit": "ns/op",
            "extra": "9274 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10 - B/op",
            "value": 845464,
            "unit": "B/op",
            "extra": "9274 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10 - allocs/op",
            "value": 12063,
            "unit": "allocs/op",
            "extra": "9274 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10",
            "value": 2890698,
            "unit": "ns/op\t 2453451 B/op\t   42363 allocs/op",
            "extra": "4300 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10 - ns/op",
            "value": 2890698,
            "unit": "ns/op",
            "extra": "4300 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10 - B/op",
            "value": 2453451,
            "unit": "B/op",
            "extra": "4300 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10 - allocs/op",
            "value": 42363,
            "unit": "allocs/op",
            "extra": "4300 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10",
            "value": 1951490,
            "unit": "ns/op\t 1370294 B/op\t   22062 allocs/op",
            "extra": "6141 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10 - ns/op",
            "value": 1951490,
            "unit": "ns/op",
            "extra": "6141 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10 - B/op",
            "value": 1370294,
            "unit": "B/op",
            "extra": "6141 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10 - allocs/op",
            "value": 22062,
            "unit": "allocs/op",
            "extra": "6141 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "arthursens2005@gmail.com",
            "name": "Arthur Silva Sens",
            "username": "ArthurSens"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "d4acdbc852af81471807fe4c72def3a72dcf125e",
          "message": "Merge pull request #97 from prometheus/deps-update/opentelemetry-go-dependencies",
          "timestamp": "2026-10-03T21:37:43-03:00",
          "tree_id": "4f81d2b768f27764f0cbe2df6f5bc9eeb171c9d0",
          "url": "https://github.com/prometheus/opentelemetry-collector-bridge/commit/d4acdbc852af81471807fe4c72def3a72dcf125e"
        },
        "date": 1791074348927,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10",
            "value": 1287160,
            "unit": "ns/op\t  845465 B/op\t   12063 allocs/op",
            "extra": "9184 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10 - ns/op",
            "value": 1287160,
            "unit": "ns/op",
            "extra": "9184 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10 - B/op",
            "value": 845465,
            "unit": "B/op",
            "extra": "9184 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10 - allocs/op",
            "value": 12063,
            "unit": "allocs/op",
            "extra": "9184 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10",
            "value": 2766426,
            "unit": "ns/op\t 2453455 B/op\t   42363 allocs/op",
            "extra": "4363 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10 - ns/op",
            "value": 2766426,
            "unit": "ns/op",
            "extra": "4363 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10 - B/op",
            "value": 2453455,
            "unit": "B/op",
            "extra": "4363 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10 - allocs/op",
            "value": 42363,
            "unit": "allocs/op",
            "extra": "4363 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10",
            "value": 1933284,
            "unit": "ns/op\t 1370294 B/op\t   22062 allocs/op",
            "extra": "6145 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10 - ns/op",
            "value": 1933284,
            "unit": "ns/op",
            "extra": "6145 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10 - B/op",
            "value": 1370294,
            "unit": "B/op",
            "extra": "6145 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10 - allocs/op",
            "value": 22062,
            "unit": "allocs/op",
            "extra": "6145 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "arthursens2005@gmail.com",
            "name": "Arthur Silva Sens",
            "username": "ArthurSens"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "39ec34a05061704d5cf9c7a63cb57cd5058a645f",
          "message": "Merge pull request #100 from prometheus/codex/update-golangci-lint\n\nUpdate golangci-lint to v2.14.0",
          "timestamp": "2026-10-11T22:47:25-03:00",
          "tree_id": "13aa877104b6a49a25c87d79253ffe104354321f",
          "url": "https://github.com/prometheus/opentelemetry-collector-bridge/commit/39ec34a05061704d5cf9c7a63cb57cd5058a645f"
        },
        "date": 1791769722233,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10",
            "value": 709552,
            "unit": "ns/op\t  845454 B/op\t   12063 allocs/op",
            "extra": "16848 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10 - ns/op",
            "value": 709552,
            "unit": "ns/op",
            "extra": "16848 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10 - B/op",
            "value": 845454,
            "unit": "B/op",
            "extra": "16848 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10 - allocs/op",
            "value": 12063,
            "unit": "allocs/op",
            "extra": "16848 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10",
            "value": 1622890,
            "unit": "ns/op\t 2453463 B/op\t   42363 allocs/op",
            "extra": "7405 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10 - ns/op",
            "value": 1622890,
            "unit": "ns/op",
            "extra": "7405 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10 - B/op",
            "value": 2453463,
            "unit": "B/op",
            "extra": "7405 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10 - allocs/op",
            "value": 42363,
            "unit": "allocs/op",
            "extra": "7405 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10",
            "value": 1059284,
            "unit": "ns/op\t 1370302 B/op\t   22062 allocs/op",
            "extra": "10000 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10 - ns/op",
            "value": 1059284,
            "unit": "ns/op",
            "extra": "10000 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10 - B/op",
            "value": 1370302,
            "unit": "B/op",
            "extra": "10000 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10 - allocs/op",
            "value": 22062,
            "unit": "allocs/op",
            "extra": "10000 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "arthursens2005@gmail.com",
            "name": "Arthur Silva Sens",
            "username": "ArthurSens"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "8d700d94b1f414f90d89ad010a2e2f4851f0d9c3",
          "message": "Merge pull request #99 from prometheus/codex/add-maintainers-file\n\nAdd MAINTAINERS.md",
          "timestamp": "2026-10-13T14:01:31-03:00",
          "tree_id": "49d16b566430edef44185df76538fde8a9959943",
          "url": "https://github.com/prometheus/opentelemetry-collector-bridge/commit/8d700d94b1f414f90d89ad010a2e2f4851f0d9c3"
        },
        "date": 1791910948927,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10",
            "value": 1104783,
            "unit": "ns/op\t  845464 B/op\t   12063 allocs/op",
            "extra": "10000 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10 - ns/op",
            "value": 1104783,
            "unit": "ns/op",
            "extra": "10000 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10 - B/op",
            "value": 845464,
            "unit": "B/op",
            "extra": "10000 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10 - allocs/op",
            "value": 12063,
            "unit": "allocs/op",
            "extra": "10000 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10",
            "value": 2388150,
            "unit": "ns/op\t 2453456 B/op\t   42363 allocs/op",
            "extra": "5076 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10 - ns/op",
            "value": 2388150,
            "unit": "ns/op",
            "extra": "5076 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10 - B/op",
            "value": 2453456,
            "unit": "B/op",
            "extra": "5076 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10 - allocs/op",
            "value": 42363,
            "unit": "allocs/op",
            "extra": "5076 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10",
            "value": 1661205,
            "unit": "ns/op\t 1370308 B/op\t   22062 allocs/op",
            "extra": "7130 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10 - ns/op",
            "value": 1661205,
            "unit": "ns/op",
            "extra": "7130 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10 - B/op",
            "value": 1370308,
            "unit": "B/op",
            "extra": "7130 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10 - allocs/op",
            "value": 22062,
            "unit": "allocs/op",
            "extra": "7130 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "arthursens2005@gmail.com",
            "name": "Arthur Silva Sens",
            "username": "ArthurSens"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "747096b5fbd25c13fe6ae85f5d8ff7f1e9ead2ba",
          "message": "Merge pull request #98 from prometheus/deps-update/golang-1.x\n\nUpdate golang Docker tag to v1.27.2",
          "timestamp": "2026-10-15T10:10:03-03:00",
          "tree_id": "9acfba9c8d1fa7bd17fdf032267c5b9688bd169c",
          "url": "https://github.com/prometheus/opentelemetry-collector-bridge/commit/747096b5fbd25c13fe6ae85f5d8ff7f1e9ead2ba"
        },
        "date": 1792069868669,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10",
            "value": 906444,
            "unit": "ns/op\t  845458 B/op\t   12063 allocs/op",
            "extra": "13560 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10 - ns/op",
            "value": 906444,
            "unit": "ns/op",
            "extra": "13560 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10 - B/op",
            "value": 845458,
            "unit": "B/op",
            "extra": "13560 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10 - allocs/op",
            "value": 12063,
            "unit": "allocs/op",
            "extra": "13560 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10",
            "value": 1998391,
            "unit": "ns/op\t 2453455 B/op\t   42363 allocs/op",
            "extra": "5985 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10 - ns/op",
            "value": 1998391,
            "unit": "ns/op",
            "extra": "5985 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10 - B/op",
            "value": 2453455,
            "unit": "B/op",
            "extra": "5985 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10 - allocs/op",
            "value": 42363,
            "unit": "allocs/op",
            "extra": "5985 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10",
            "value": 1411781,
            "unit": "ns/op\t 1370302 B/op\t   22062 allocs/op",
            "extra": "8803 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10 - ns/op",
            "value": 1411781,
            "unit": "ns/op",
            "extra": "8803 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10 - B/op",
            "value": 1370302,
            "unit": "B/op",
            "extra": "8803 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10 - allocs/op",
            "value": 22062,
            "unit": "allocs/op",
            "extra": "8803 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "arthursens2005@gmail.com",
            "name": "Arthur Silva Sens",
            "username": "ArthurSens"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "db2118a746418394de8d3cffd742ff93e903c424",
          "message": "Merge pull request #103 from prometheus/codex/per-receiver-lifecycle\n\nReturn per-receiver exporter shutdown handles",
          "timestamp": "2026-10-19T14:41:14-03:00",
          "tree_id": "6ee8f8f2f2b2e508c276a5d2d669448bd42054fa",
          "url": "https://github.com/prometheus/opentelemetry-collector-bridge/commit/db2118a746418394de8d3cffd742ff93e903c424"
        },
        "date": 1792431760876,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10",
            "value": 1251432,
            "unit": "ns/op\t  845464 B/op\t   12063 allocs/op",
            "extra": "9441 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10 - ns/op",
            "value": 1251432,
            "unit": "ns/op",
            "extra": "9441 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10 - B/op",
            "value": 845464,
            "unit": "B/op",
            "extra": "9441 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10 - allocs/op",
            "value": 12063,
            "unit": "allocs/op",
            "extra": "9441 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10",
            "value": 2677546,
            "unit": "ns/op\t 2453452 B/op\t   42363 allocs/op",
            "extra": "4539 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10 - ns/op",
            "value": 2677546,
            "unit": "ns/op",
            "extra": "4539 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10 - B/op",
            "value": 2453452,
            "unit": "B/op",
            "extra": "4539 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10 - allocs/op",
            "value": 42363,
            "unit": "allocs/op",
            "extra": "4539 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10",
            "value": 1876207,
            "unit": "ns/op\t 1370292 B/op\t   22062 allocs/op",
            "extra": "6381 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10 - ns/op",
            "value": 1876207,
            "unit": "ns/op",
            "extra": "6381 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10 - B/op",
            "value": 1370292,
            "unit": "B/op",
            "extra": "6381 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10 - allocs/op",
            "value": 22062,
            "unit": "allocs/op",
            "extra": "6381 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "arthursens2005@gmail.com",
            "name": "Arthur Silva Sens",
            "username": "ArthurSens"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "d68cc8360c7103396ee4e2de6a47e8358e19a65d",
          "message": "Merge pull request #102 from prometheus/codex/config-isolation\n\nIsolate default configs between receiver instances",
          "timestamp": "2026-10-19T14:47:40-03:00",
          "tree_id": "d971dc98ef98aae3828d0d6231d0bfc006e9e3ee",
          "url": "https://github.com/prometheus/opentelemetry-collector-bridge/commit/d68cc8360c7103396ee4e2de6a47e8358e19a65d"
        },
        "date": 1792432163732,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10",
            "value": 1378952,
            "unit": "ns/op\t  845452 B/op\t   12063 allocs/op",
            "extra": "8989 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10 - ns/op",
            "value": 1378952,
            "unit": "ns/op",
            "extra": "8989 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10 - B/op",
            "value": 845452,
            "unit": "B/op",
            "extra": "8989 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10 - allocs/op",
            "value": 12063,
            "unit": "allocs/op",
            "extra": "8989 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10",
            "value": 2722313,
            "unit": "ns/op\t 2453447 B/op\t   42363 allocs/op",
            "extra": "4256 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10 - ns/op",
            "value": 2722313,
            "unit": "ns/op",
            "extra": "4256 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10 - B/op",
            "value": 2453447,
            "unit": "B/op",
            "extra": "4256 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10 - allocs/op",
            "value": 42363,
            "unit": "allocs/op",
            "extra": "4256 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10",
            "value": 1914142,
            "unit": "ns/op\t 1370290 B/op\t   22062 allocs/op",
            "extra": "6258 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10 - ns/op",
            "value": 1914142,
            "unit": "ns/op",
            "extra": "6258 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10 - B/op",
            "value": 1370290,
            "unit": "B/op",
            "extra": "6258 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10 - allocs/op",
            "value": 22062,
            "unit": "allocs/op",
            "extra": "6258 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "arthursens2005@gmail.com",
            "name": "Arthur Silva Sens",
            "username": "ArthurSens"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "8874773303de2ebe82063b3fa10321b597c5fe17",
          "message": "Merge pull request #101 from prometheus/deps-update/opentelemetry-go-dependencies",
          "timestamp": "2026-10-20T16:12:21-03:00",
          "tree_id": "f780d49be15752fbc7567edd1f882fa0621de7ab",
          "url": "https://github.com/prometheus/opentelemetry-collector-bridge/commit/8874773303de2ebe82063b3fa10321b597c5fe17"
        },
        "date": 1792523655681,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10",
            "value": 1371764,
            "unit": "ns/op\t  845452 B/op\t   12063 allocs/op",
            "extra": "8864 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10 - ns/op",
            "value": 1371764,
            "unit": "ns/op",
            "extra": "8864 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10 - B/op",
            "value": 845452,
            "unit": "B/op",
            "extra": "8864 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10 - allocs/op",
            "value": 12063,
            "unit": "allocs/op",
            "extra": "8864 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10",
            "value": 2705802,
            "unit": "ns/op\t 2453446 B/op\t   42363 allocs/op",
            "extra": "4392 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10 - ns/op",
            "value": 2705802,
            "unit": "ns/op",
            "extra": "4392 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10 - B/op",
            "value": 2453446,
            "unit": "B/op",
            "extra": "4392 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10 - allocs/op",
            "value": 42363,
            "unit": "allocs/op",
            "extra": "4392 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10",
            "value": 1883915,
            "unit": "ns/op\t 1370289 B/op\t   22062 allocs/op",
            "extra": "6452 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10 - ns/op",
            "value": 1883915,
            "unit": "ns/op",
            "extra": "6452 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10 - B/op",
            "value": 1370289,
            "unit": "B/op",
            "extra": "6452 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10 - allocs/op",
            "value": 22062,
            "unit": "allocs/op",
            "extra": "6452 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "arthursens2005@gmail.com",
            "name": "Arthur Silva Sens",
            "username": "ArthurSens"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "1fa12ff5fc057fe60423e1709c7669b4f5d404d4",
          "message": "Merge pull request #104 from prometheus/deps-update/golang-1.x",
          "timestamp": "2026-10-20T16:13:24-03:00",
          "tree_id": "e9c3532d8d80780819a80b50555e9e08cfcae93f",
          "url": "https://github.com/prometheus/opentelemetry-collector-bridge/commit/1fa12ff5fc057fe60423e1709c7669b4f5d404d4"
        },
        "date": 1792523697885,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10",
            "value": 764928,
            "unit": "ns/op\t  845448 B/op\t   12063 allocs/op",
            "extra": "15517 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10 - ns/op",
            "value": 764928,
            "unit": "ns/op",
            "extra": "15517 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10 - B/op",
            "value": 845448,
            "unit": "B/op",
            "extra": "15517 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10 - allocs/op",
            "value": 12063,
            "unit": "allocs/op",
            "extra": "15517 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10",
            "value": 1624142,
            "unit": "ns/op\t 2453444 B/op\t   42363 allocs/op",
            "extra": "7576 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10 - ns/op",
            "value": 1624142,
            "unit": "ns/op",
            "extra": "7576 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10 - B/op",
            "value": 2453444,
            "unit": "B/op",
            "extra": "7576 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10 - allocs/op",
            "value": 42363,
            "unit": "allocs/op",
            "extra": "7576 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10",
            "value": 1126517,
            "unit": "ns/op\t 1370295 B/op\t   22062 allocs/op",
            "extra": "10000 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10 - ns/op",
            "value": 1126517,
            "unit": "ns/op",
            "extra": "10000 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10 - B/op",
            "value": 1370295,
            "unit": "B/op",
            "extra": "10000 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10 - allocs/op",
            "value": 22062,
            "unit": "allocs/op",
            "extra": "10000 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "arthursens2005@gmail.com",
            "name": "Arthur Silva Sens",
            "username": "ArthurSens"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "bd2ab8f7b016a3b47cf67025d1472014ba617c96",
          "message": "Merge pull request #106 from prometheus/codex/fix-pr105-security-ci\n\nci: add GitHub Actions security checks and disable lint caching",
          "timestamp": "2026-10-22T15:06:05-03:00",
          "tree_id": "8c8e23a1826a52c26c8bf2d1fd8f5aecdc61f2a8",
          "url": "https://github.com/prometheus/opentelemetry-collector-bridge/commit/bd2ab8f7b016a3b47cf67025d1472014ba617c96"
        },
        "date": 1792692431353,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10",
            "value": 1356651,
            "unit": "ns/op\t  845455 B/op\t   12063 allocs/op",
            "extra": "9232 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10 - ns/op",
            "value": 1356651,
            "unit": "ns/op",
            "extra": "9232 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10 - B/op",
            "value": 845455,
            "unit": "B/op",
            "extra": "9232 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10 - allocs/op",
            "value": 12063,
            "unit": "allocs/op",
            "extra": "9232 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10",
            "value": 2761268,
            "unit": "ns/op\t 2453443 B/op\t   42363 allocs/op",
            "extra": "4366 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10 - ns/op",
            "value": 2761268,
            "unit": "ns/op",
            "extra": "4366 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10 - B/op",
            "value": 2453443,
            "unit": "B/op",
            "extra": "4366 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10 - allocs/op",
            "value": 42363,
            "unit": "allocs/op",
            "extra": "4366 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10",
            "value": 1844702,
            "unit": "ns/op\t 1370293 B/op\t   22062 allocs/op",
            "extra": "6541 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10 - ns/op",
            "value": 1844702,
            "unit": "ns/op",
            "extra": "6541 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10 - B/op",
            "value": 1370293,
            "unit": "B/op",
            "extra": "6541 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10 - allocs/op",
            "value": 22062,
            "unit": "allocs/op",
            "extra": "6541 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "arthursens2005@gmail.com",
            "name": "Arthur Silva Sens",
            "username": "ArthurSens"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "e9911e70ad701abfb5f03e808b4ebb1fef448d70",
          "message": "Merge pull request #107 from prombot/repo_sync\n\nSynchronize common files from prometheus/prometheus",
          "timestamp": "2026-10-23T15:20:21-03:00",
          "tree_id": "11671860a6a1a5aa2829d23e0e480a566c9333c1",
          "url": "https://github.com/prometheus/opentelemetry-collector-bridge/commit/e9911e70ad701abfb5f03e808b4ebb1fef448d70"
        },
        "date": 1792779688944,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10",
            "value": 1379824,
            "unit": "ns/op\t  845452 B/op\t   12063 allocs/op",
            "extra": "8305 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10 - ns/op",
            "value": 1379824,
            "unit": "ns/op",
            "extra": "8305 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10 - B/op",
            "value": 845452,
            "unit": "B/op",
            "extra": "8305 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10 - allocs/op",
            "value": 12063,
            "unit": "allocs/op",
            "extra": "8305 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10",
            "value": 2674109,
            "unit": "ns/op\t 2453447 B/op\t   42363 allocs/op",
            "extra": "4420 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10 - ns/op",
            "value": 2674109,
            "unit": "ns/op",
            "extra": "4420 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10 - B/op",
            "value": 2453447,
            "unit": "B/op",
            "extra": "4420 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10 - allocs/op",
            "value": 42363,
            "unit": "allocs/op",
            "extra": "4420 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10",
            "value": 1902370,
            "unit": "ns/op\t 1370296 B/op\t   22062 allocs/op",
            "extra": "6274 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10 - ns/op",
            "value": 1902370,
            "unit": "ns/op",
            "extra": "6274 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10 - B/op",
            "value": 1370296,
            "unit": "B/op",
            "extra": "6274 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10 - allocs/op",
            "value": 22062,
            "unit": "allocs/op",
            "extra": "6274 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "arthursens2005@gmail.com",
            "name": "Arthur Silva Sens",
            "username": "ArthurSens"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "0a5dba39f7b178d944a519308af077cd01cb54f6",
          "message": "Merge pull request #108 from prombot/repo_sync\n\nSynchronize common files from prometheus/prometheus",
          "timestamp": "2026-11-27T09:53:41-03:00",
          "tree_id": "5108fad5ed20864a33a369edfd781e122cdbfedf",
          "url": "https://github.com/prometheus/opentelemetry-collector-bridge/commit/0a5dba39f7b178d944a519308af077cd01cb54f6"
        },
        "date": 1795784127830,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10",
            "value": 983460,
            "unit": "ns/op\t  845451 B/op\t   12063 allocs/op",
            "extra": "12018 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10 - ns/op",
            "value": 983460,
            "unit": "ns/op",
            "extra": "12018 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10 - B/op",
            "value": 845451,
            "unit": "B/op",
            "extra": "12018 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10 - allocs/op",
            "value": 12063,
            "unit": "allocs/op",
            "extra": "12018 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10",
            "value": 2003502,
            "unit": "ns/op\t 2453445 B/op\t   42363 allocs/op",
            "extra": "6122 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10 - ns/op",
            "value": 2003502,
            "unit": "ns/op",
            "extra": "6122 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10 - B/op",
            "value": 2453445,
            "unit": "B/op",
            "extra": "6122 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10 - allocs/op",
            "value": 42363,
            "unit": "allocs/op",
            "extra": "6122 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10",
            "value": 1387727,
            "unit": "ns/op\t 1370293 B/op\t   22062 allocs/op",
            "extra": "8836 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10 - ns/op",
            "value": 1387727,
            "unit": "ns/op",
            "extra": "8836 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10 - B/op",
            "value": 1370293,
            "unit": "B/op",
            "extra": "8836 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10 - allocs/op",
            "value": 22062,
            "unit": "allocs/op",
            "extra": "8836 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "arthursens2005@gmail.com",
            "name": "Arthur Silva Sens",
            "username": "ArthurSens"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "7db8aa69d03c032fee9abade38d96a7879c1c593",
          "message": "Merge pull request #109 from prometheus/org-infra/update-maintainers\n\nchore: update MAINTAINERS.md",
          "timestamp": "2026-12-01T13:28:01-03:00",
          "tree_id": "844632d5b53576d1c3c0acda8f7d34c55d995f45",
          "url": "https://github.com/prometheus/opentelemetry-collector-bridge/commit/7db8aa69d03c032fee9abade38d96a7879c1c593"
        },
        "date": 1796142551875,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10",
            "value": 808768,
            "unit": "ns/op\t  845450 B/op\t   12063 allocs/op",
            "extra": "14304 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10 - ns/op",
            "value": 808768,
            "unit": "ns/op",
            "extra": "14304 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10 - B/op",
            "value": 845450,
            "unit": "B/op",
            "extra": "14304 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10 - allocs/op",
            "value": 12063,
            "unit": "allocs/op",
            "extra": "14304 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10",
            "value": 1685782,
            "unit": "ns/op\t 2453442 B/op\t   42363 allocs/op",
            "extra": "7299 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10 - ns/op",
            "value": 1685782,
            "unit": "ns/op",
            "extra": "7299 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10 - B/op",
            "value": 2453442,
            "unit": "B/op",
            "extra": "7299 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10 - allocs/op",
            "value": 42363,
            "unit": "allocs/op",
            "extra": "7299 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10",
            "value": 1159679,
            "unit": "ns/op\t 1370294 B/op\t   22062 allocs/op",
            "extra": "10000 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10 - ns/op",
            "value": 1159679,
            "unit": "ns/op",
            "extra": "10000 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10 - B/op",
            "value": 1370294,
            "unit": "B/op",
            "extra": "10000 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10 - allocs/op",
            "value": 22062,
            "unit": "allocs/op",
            "extra": "10000 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "arthursens2005@gmail.com",
            "name": "Arthur Silva Sens",
            "username": "ArthurSens"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "38f951e9bb3a264d06dcc4ff2910f7271d1f6166",
          "message": "Merge pull request #110 from prombot/repo_sync\n\nSynchronize common files from prometheus/prometheus",
          "timestamp": "2026-12-04T11:44:32-03:00",
          "tree_id": "169ca92de103fc1b286bcd6de73fa4b1dcccd070",
          "url": "https://github.com/prometheus/opentelemetry-collector-bridge/commit/38f951e9bb3a264d06dcc4ff2910f7271d1f6166"
        },
        "date": 1796395539740,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10",
            "value": 976369,
            "unit": "ns/op\t  845454 B/op\t   12063 allocs/op",
            "extra": "12054 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10 - ns/op",
            "value": 976369,
            "unit": "ns/op",
            "extra": "12054 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10 - B/op",
            "value": 845454,
            "unit": "B/op",
            "extra": "12054 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10 - allocs/op",
            "value": 12063,
            "unit": "allocs/op",
            "extra": "12054 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10",
            "value": 2071600,
            "unit": "ns/op\t 2453445 B/op\t   42363 allocs/op",
            "extra": "5595 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10 - ns/op",
            "value": 2071600,
            "unit": "ns/op",
            "extra": "5595 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10 - B/op",
            "value": 2453445,
            "unit": "B/op",
            "extra": "5595 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10 - allocs/op",
            "value": 42363,
            "unit": "allocs/op",
            "extra": "5595 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10",
            "value": 1425321,
            "unit": "ns/op\t 1370293 B/op\t   22062 allocs/op",
            "extra": "8312 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10 - ns/op",
            "value": 1425321,
            "unit": "ns/op",
            "extra": "8312 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10 - B/op",
            "value": 1370293,
            "unit": "B/op",
            "extra": "8312 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10 - allocs/op",
            "value": 22062,
            "unit": "allocs/op",
            "extra": "8312 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "prometheus-team@googlegroups.com",
            "name": "PrometheusBot",
            "username": "prombot"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "9227fc03787f97b8565344a196e5fac1cf364924",
          "message": "Update common Prometheus files (#111)\n\nSigned-off-by: prombot <prometheus-team@googlegroups.com>",
          "timestamp": "2026-12-09T19:58:28+01:00",
          "tree_id": "3e8b708e7e3523922effa160688ace1386907e06",
          "url": "https://github.com/prometheus/opentelemetry-collector-bridge/commit/9227fc03787f97b8565344a196e5fac1cf364924"
        },
        "date": 1796842761959,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10",
            "value": 1269252,
            "unit": "ns/op\t  845451 B/op\t   12063 allocs/op",
            "extra": "8668 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10 - ns/op",
            "value": 1269252,
            "unit": "ns/op",
            "extra": "8668 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10 - B/op",
            "value": 845451,
            "unit": "B/op",
            "extra": "8668 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10 - allocs/op",
            "value": 12063,
            "unit": "allocs/op",
            "extra": "8668 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10",
            "value": 2651228,
            "unit": "ns/op\t 2453440 B/op\t   42363 allocs/op",
            "extra": "4522 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10 - ns/op",
            "value": 2651228,
            "unit": "ns/op",
            "extra": "4522 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10 - B/op",
            "value": 2453440,
            "unit": "B/op",
            "extra": "4522 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10 - allocs/op",
            "value": 42363,
            "unit": "allocs/op",
            "extra": "4522 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10",
            "value": 1803002,
            "unit": "ns/op\t 1370290 B/op\t   22062 allocs/op",
            "extra": "6718 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10 - ns/op",
            "value": 1803002,
            "unit": "ns/op",
            "extra": "6718 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10 - B/op",
            "value": 1370290,
            "unit": "B/op",
            "extra": "6718 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10 - allocs/op",
            "value": 22062,
            "unit": "allocs/op",
            "extra": "6718 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "arthursens2005@gmail.com",
            "name": "Arthur Silva Sens",
            "username": "ArthurSens"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "d90d5b014fc93810893f3e285f913bca472c6f12",
          "message": "Merge pull request #112 from prombot/repo_sync\n\nSynchronize common files from prometheus/prometheus",
          "timestamp": "2026-12-17T15:04:46-03:00",
          "tree_id": "f6e6e4aac852a7de6e1ad34cf636c4caa9fbe8b4",
          "url": "https://github.com/prometheus/opentelemetry-collector-bridge/commit/d90d5b014fc93810893f3e285f913bca472c6f12"
        },
        "date": 1797530744676,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10",
            "value": 1350412,
            "unit": "ns/op\t  845454 B/op\t   12063 allocs/op",
            "extra": "9105 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10 - ns/op",
            "value": 1350412,
            "unit": "ns/op",
            "extra": "9105 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10 - B/op",
            "value": 845454,
            "unit": "B/op",
            "extra": "9105 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/counters/metrics_100/cardinality_10 - allocs/op",
            "value": 12063,
            "unit": "allocs/op",
            "extra": "9105 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10",
            "value": 2629923,
            "unit": "ns/op\t 2453444 B/op\t   42363 allocs/op",
            "extra": "4630 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10 - ns/op",
            "value": 2629923,
            "unit": "ns/op",
            "extra": "4630 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10 - B/op",
            "value": 2453444,
            "unit": "B/op",
            "extra": "4630 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/histograms/metrics_100/cardinality_10 - allocs/op",
            "value": 42363,
            "unit": "allocs/op",
            "extra": "4630 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10",
            "value": 1873894,
            "unit": "ns/op\t 1370293 B/op\t   22062 allocs/op",
            "extra": "6603 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10 - ns/op",
            "value": 1873894,
            "unit": "ns/op",
            "extra": "6603 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10 - B/op",
            "value": 1370293,
            "unit": "B/op",
            "extra": "6603 times\n4 procs"
          },
          {
            "name": "BenchmarkScrapeAndExport/mixed/metrics_100/cardinality_10 - allocs/op",
            "value": 22062,
            "unit": "allocs/op",
            "extra": "6603 times\n4 procs"
          }
        ]
      }
    ]
  }
}