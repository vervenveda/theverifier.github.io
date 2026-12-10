import unittest
from build_news_feed import education_edition
class EducationEditionTests(unittest.TestCase):
    def test_source_identity(self):
        rows=[{"sourceId":"edweek"},{"sourceId":"bbc-education"},{"sourceId":"ala"},{"sourceId":"vox","title":"School news"},{"sourceId":"nasa"}]
        result=education_edition(rows,[{"id":"ala"},{"id":"vox"}],"2026-12-10T00:00:00Z")
        self.assertEqual(result["storyCount"],3)
        self.assertEqual(result["sourceHealth"],[{"id":"ala"}])
    def test_empty(self):
        self.assertEqual(education_edition([],[],"")["storyCount"],0)
