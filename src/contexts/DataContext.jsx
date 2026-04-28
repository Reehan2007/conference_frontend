import React, { createContext, useContext, useState, useCallback } from "react";

const INITIAL_PAPERS = [
  { id: "p1", title: "Deep Learning for Climate Prediction Models", abstract: "This paper explores novel deep learning architectures for improving climate prediction accuracy using transformer-based models and satellite imagery data.", status: "pending", authorId: "2", authorName: "James Wilson", submittedAt: "2024-03-15" },
  { id: "p2", title: "Quantum Computing in Cryptography", abstract: "An analysis of post-quantum cryptographic algorithms and their resistance to quantum computing attacks, with benchmarks on current quantum hardware.", status: "under_review", authorId: "2", authorName: "James Wilson", submittedAt: "2024-03-12", reviewerId: "3" },
  { id: "p3", title: "Federated Learning for Healthcare Data", abstract: "A privacy-preserving approach to training machine learning models on distributed healthcare datasets without centralizing sensitive patient information.", status: "accepted", authorId: "4", authorName: "Maria Lopez", submittedAt: "2024-03-10" },
  { id: "p4", title: "Edge Computing in IoT Networks", abstract: "Optimization strategies for deploying machine learning inference at the edge, reducing latency and bandwidth requirements in IoT sensor networks.", status: "rejected", authorId: "5", authorName: "Robert Kim", submittedAt: "2024-03-08" },
  { id: "p5", title: "Natural Language Processing for Legal Documents", abstract: "Automated extraction and summarization of key clauses from legal contracts using fine-tuned language models with domain-specific training data.", status: "pending", authorId: "2", authorName: "James Wilson", submittedAt: "2024-03-20" },
];

const INITIAL_REVIEWS = [
  { id: "r1", paperId: "p2", reviewerId: "3", reviewerName: "Prof. Emily Davis", score: 8, comments: "Strong methodology and clear presentation. The benchmarks are comprehensive. Minor revisions suggested for the related work section.", createdAt: "2024-03-14" },
  { id: "r2", paperId: "p3", reviewerId: "3", reviewerName: "Prof. Emily Davis", score: 9, comments: "Excellent contribution to the field. The privacy guarantees are well-formalized and the experimental results are convincing.", createdAt: "2024-03-13" },
];

const INITIAL_SCHEDULE = [
  { id: "s1", title: "Opening Keynote: Future of AI", time: "2024-06-15T09:00", endTime: "2024-06-15T10:00", room: "Main Hall A", speaker: "Dr. Sarah Chen", track: "Keynote" },
  { id: "s2", title: "Deep Learning Workshop", time: "2024-06-15T10:30", endTime: "2024-06-15T12:00", room: "Room 201", track: "Workshop" },
  { id: "s3", title: "Paper Presentations: NLP Track", time: "2024-06-15T13:00", endTime: "2024-06-15T15:00", room: "Room 302", track: "Papers" },
  { id: "s4", title: "Networking Lunch", time: "2024-06-15T12:00", endTime: "2024-06-15T13:00", room: "Dining Hall", track: "Social" },
  { id: "s5", title: "Panel: Ethics in AI Research", time: "2024-06-15T15:30", endTime: "2024-06-15T17:00", room: "Main Hall A", speaker: "Panel", track: "Panel" },
];

const INITIAL_CONFERENCES = [
  { id: "c1", name: "ICML 2024 — International Conference on Machine Learning", date: "June 15-18, 2024", location: "Vienna, Austria", registered: true },
  { id: "c2", name: "NeurIPS 2024 — Neural Information Processing Systems", date: "December 9-15, 2024", location: "Vancouver, Canada", registered: false },
  { id: "c3", name: "ACL 2024 — Association for Computational Linguistics", date: "August 12-17, 2024", location: "Bangkok, Thailand", registered: false },
];

const DataContext = createContext(null);

export const DataProvider = ({ children }) => {
  const [papers, setPapers] = useState(INITIAL_PAPERS);
  const [reviews, setReviews] = useState(INITIAL_REVIEWS);
  const [schedule, setSchedule] = useState(INITIAL_SCHEDULE);
  const [conferences, setConferences] = useState(INITIAL_CONFERENCES);

  const addPaper = useCallback((paper) => {
    setPapers((prev) => [...prev, { ...paper, id: `p${Date.now()}`, submittedAt: new Date().toISOString().split("T")[0], status: "pending" }]);
  }, []);

  const updatePaperStatus = useCallback((id, status) => {
    setPapers((prev) => prev.map((p) => (p.id === id ? { ...p, status } : p)));
  }, []);

  const assignReviewer = useCallback((paperId, reviewerId) => {
    setPapers((prev) => prev.map((p) => (p.id === paperId ? { ...p, status: "under_review", reviewerId } : p)));
  }, []);

  const addReview = useCallback((review) => {
    setReviews((prev) => [...prev, { ...review, id: `r${Date.now()}`, createdAt: new Date().toISOString().split("T")[0] }]);
  }, []);

  const addScheduleItem = useCallback((item) => {
    setSchedule((prev) => [...prev, { ...item, id: `s${Date.now()}` }]);
  }, []);

  const removeScheduleItem = useCallback((id) => {
    setSchedule((prev) => prev.filter((s) => s.id !== id));
  }, []);

  const toggleConferenceRegistration = useCallback((id) => {
    setConferences((prev) => prev.map((c) => (c.id === id ? { ...c, registered: !c.registered } : c)));
  }, []);

  return (
    <DataContext.Provider value={{ papers, reviews, schedule, conferences, addPaper, updatePaperStatus, assignReviewer, addReview, addScheduleItem, removeScheduleItem, toggleConferenceRegistration }}>
      {children}
    </DataContext.Provider>
  );
};

export const useData = () => {
  const ctx = useContext(DataContext);
  if (!ctx) throw new Error("useData must be used within DataProvider");
  return ctx;
};
