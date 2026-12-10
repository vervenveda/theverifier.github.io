import unittest
from build_news_feed import science_edition

class ScienceEditionTests(unittest.TestCase):
    def test_specialist_identity_not_keywords(self):
        rows = [{"sourceId":"education-week","title":"AI research science"}, {"sourceId":"nasa","title":"Mission update"}, {"sourceId":"sciencedaily","title":"Discovery"}, {"sourceId":"vox","title":"Physics"}]
        result = science_edition(rows, [{"id":"nasa"},{"id":"vox"}], "2026-12-10T00:00:00Z")
        self.assertEqual(result["storyCount"],2)
        self.assertEqual([x["sourceId"] for x in result["stories"]],["nasa","sciencedaily"])
        self.assertEqual(result["sourceHealth"],[{"id":"nasa"}])
    def test_empty(self):
        self.assertEqual(science_edition([], [], "")["storyCount"],0)

if __name__ == "__main__":
    unittest.main()
