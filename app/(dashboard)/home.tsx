// import BottomSheet from "@/components/common/bottom-sheet/bottom-sheet";
// import AddCommentToALesson from "@/components/common/comments/add-comment-to-lesson";
// import CommentCard from "@/components/common/comments/comment-card";
// import VideoPlayer from "@/components/common/lessons/video/home-video-player";
// import {
//   commentOnLesson,
//   getHomeLessonVideos,
//   getLessonComments,
//   likeAComment,
//   likeALesson,
// } from "@/state/lessons/lesson.slice";
// import { HomeLessonVideo, LessonComment } from "@/types/lessons";
// import React, {
//   memo,
//   useCallback,
//   useEffect,
//   useMemo,
//   useRef,
//   useState,
// } from "react";

// import {
//   ActivityIndicator,
//   Dimensions,
//   FlatList,
//   InteractionManager,
//   Keyboard,
//   KeyboardAvoidingView,
//   Platform,
//   StatusBar,
//   Text,
//   View,
// } from "react-native";

// import { useSafeAreaInsets } from "react-native-safe-area-context";
// import { useDispatch, useSelector } from "react-redux";

// // Constants - Calculated once
// const { height: screenHeight, width: screenWidth } = Dimensions.get("window");
// const statusBarHeight =
//   Platform.OS === "android" ? StatusBar.currentHeight || 0 : 0;

// // Optimized viewport height calculation
// const getViewportHeight = () => {
//   if (Platform.OS === "ios") {
//     return screenHeight - 148;
//   } else {
//     return screenHeight - (statusBarHeight + 56);
//   }
// };

// const VIEWPORT_HEIGHT = getViewportHeight();

// // Memoized components to prevent unnecessary re-renders
// const LoadingSpinner = memo(() => (
//   <View className="flex-1 justify-center items-center bg-white dark:bg-black">
//     <ActivityIndicator size="large" className="dark:text-white" />
//   </View>
// ));

// const EmptyComments = memo(() => (
//   <View className="flex-1 items-center justify-center py-20">
//     <Text className="text-gray-500 dark:text-gray-400 text-center">
//       No comments yet. Be the first to comment!
//     </Text>
//   </View>
// ));

// const CommentListFooter = memo(() => <View style={{ height: 20 }} />);

// // Optimized Comment Item with proper memoization
// const CommentItem = memo(
//   ({
//     item,
//     onLikeComment,
//   }: {
//     item: LessonComment;
//     onLikeComment: (id: string, isLiked: boolean) => void;
//   }) => {
//     const handleLike = useCallback(() => {
//       onLikeComment(item.comment_id.toString(), item.is_liked);
//     }, [item.comment_id, item.is_liked, onLikeComment]);

//     return <CommentCard comment={item} handleLike={handleLike} />;
//   }
// );

// // Optimized Video Item with proper visibility handling
// const VideoItem = memo(
//   ({
//     item,
//     index,
//     isVisible,
//     isBottomSheetVisible,
//     onLikeLesson,
//     onShowComments,
//   }: {
//     item: HomeLessonVideo;
//     index: number;
//     isVisible: boolean;
//     isBottomSheetVisible: boolean;
//     onLikeLesson: (id: string) => void;
//     onShowComments: (id: string) => void;
//   }) => {
//     const handleLike = useCallback(() => {
//       onLikeLesson(item.id.toString());
//     }, [item.id, onLikeLesson]);

//     const handleShowComments = useCallback(() => {
//       onShowComments(item.id.toString());
//     }, [item.id, onShowComments]);

//     return (
//       <View
//         style={{
//           height: VIEWPORT_HEIGHT,
//           width: screenWidth,
//           minHeight: VIEWPORT_HEIGHT,
//         }}
//         className="relative flex-1 bg-white dark:bg-black"
//       >
//         <VideoPlayer
//           item={{
//             ...item,
//             isVisible,
//           }}
//           onLikeOrUnlikeLesson={handleLike}
//           isBottomSheetVisible={isBottomSheetVisible}
//           onShowComments={handleShowComments}
//         />

//         <View
//           className="absolute bottom-0 left-0 right-0 h-20 pointer-events-none"
//           style={{
//             background: "linear-gradient(transparent, rgba(0,0,0,0.3))",
//           }}
//         />
//       </View>
//     );
//   }
// );

// function HomeScreen() {
//   const dispatch = useDispatch();
//   const flatListRef = useRef<FlatList>(null);
//   const commentsListRef = useRef<FlatList>(null);
//   const insets = useSafeAreaInsets();

//   // Use ref to track current visible index for immediate updates
//   const currentVisibleIndex = useRef(0);
//   const isScrolling = useRef(false);
//   const scrollTimeout = useRef<NodeJS.Timeout>();

//   // State management
//   const [viewableItemIndex, setViewableItemIndex] = useState(0);
//   const [lessonId, setLessonId] = useState<string>("");
//   const [isBottomSheetVisible, setIsBottomSheetVisible] = useState(false);
//   const [comment, setComment] = useState<string>("");

//   // Redux state
//   const {
//     homeLessonVideos,
//     isCommenting,
//     success,
//     isLoading,
//     isCommentLoading,
//     lessonComments,
//   } = useSelector((state: any) => state.lessons);

//   // Effects
//   useEffect(() => {
//     // Use InteractionManager to delay non-critical operations
//     const task = InteractionManager.runAfterInteractions(() => {
//       dispatch(getHomeLessonVideos() as any);
//     });

//     return () => task.cancel();
//   }, [dispatch]);

//   useEffect(() => {
//     if (success) {
//       setComment("");
//     }
//   }, [success]);

//   // Optimized viewability handling with debouncing
//   const onViewableItemsChanged = useCallback(({ viewableItems }: any) => {
//     if (viewableItems.length > 0) {
//       const newVisibleIndex = viewableItems[0].index;
//       currentVisibleIndex.current = newVisibleIndex;

//       // Clear any existing timeout
//       if (scrollTimeout.current) {
//         clearTimeout(scrollTimeout.current);
//       }

//       // Debounce the state update to prevent rapid re-renders
//       scrollTimeout.current = setTimeout(() => {
//         if (currentVisibleIndex.current === newVisibleIndex) {
//           setViewableItemIndex(newVisibleIndex);
//           isScrolling.current = false;
//         }
//       }, 100);
//     }
//   }, []);

//   // Optimized viewability config
//   const viewabilityConfig = useMemo(
//     () => ({
//       itemVisiblePercentThreshold: 60, // Increased for better detection
//       minimumViewTime: 150, // Slightly increased
//       waitForInteraction: false,
//     }),
//     []
//   );

//   // Memoized enhanced data with better performance
//   const enhancedData = useMemo(() => {
//     if (!homeLessonVideos || homeLessonVideos.length === 0) return [];

//     return homeLessonVideos.map((item: HomeLessonVideo, index: number) => ({
//       ...item,
//       // Use currentVisibleIndex.current for immediate visibility updates
//       isVisible: index === currentVisibleIndex.current,
//     }));
//   }, [homeLessonVideos, viewableItemIndex]); // Keep viewableItemIndex for controlled re-renders

//   // Optimized callback handlers
//   const handleCommentOnLesson = useCallback(
//     (content: string) => {
//       dispatch(commentOnLesson({ lessonId, content }) as any);
//       setComment("");
//     },
//     [dispatch, lessonId]
//   );

//   const handleLikeLesson = useCallback(
//     (id: string) => {
//       dispatch(likeALesson(id) as any);
//     },
//     [dispatch]
//   );

//   const handleShowComments = useCallback(
//     (id: string) => {
//       dispatch(getLessonComments(id) as any);
//       setLessonId(id);
//       setIsBottomSheetVisible(true);
//     },
//     [dispatch]
//   );

//   const handleLikeComment = useCallback(
//     (id: string, isLiked: boolean) => {
//       dispatch(likeAComment({ id, isLiked }) as any);
//     },
//     [dispatch]
//   );

//   const handleCloseBottomSheet = useCallback(() => {
//     Keyboard.dismiss();
//     setIsBottomSheetVisible(false);
//   }, []);

//   // Scroll event handlers for better performance
//   const onScrollBeginDrag = useCallback(() => {
//     isScrolling.current = true;
//   }, []);

//   const onScrollEndDrag = useCallback(() => {
//     // Small delay to ensure scroll has settled
//     setTimeout(() => {
//       isScrolling.current = false;
//     }, 100);
//   }, []);

//   // Optimized render functions
//   const renderVideoItem = useCallback(
//     ({ item, index }: { item: HomeLessonVideo; index: number }) => {
//       return (
//         <VideoItem
//           key={`${item.id}-${index}`}
//           item={item}
//           index={index}
//           isVisible={index === viewableItemIndex}
//           isBottomSheetVisible={isBottomSheetVisible}
//           onLikeLesson={handleLikeLesson}
//           onShowComments={handleShowComments}
//         />
//       );
//     },
//     [
//       viewableItemIndex,
//       isBottomSheetVisible,
//       handleLikeLesson,
//       handleShowComments,
//     ]
//   );

//   const renderCommentItem = useCallback(
//     ({ item }: { item: LessonComment }) => (
//       <CommentItem
//         key={item.comment_id.toString()}
//         item={item}
//         onLikeComment={handleLikeComment}
//       />
//     ),
//     [handleLikeComment]
//   );

//   // Optimized key extractors
//   const keyExtractor = useCallback(
//     (item: HomeLessonVideo, index: number) => `video-${item.id}-${index}`,
//     []
//   );

//   const commentKeyExtractor = useCallback(
//     (item: LessonComment) => `comment-${item.comment_id}`,
//     []
//   );

//   // Optimized item layout for better scroll performance
//   const getItemLayout = useCallback(
//     (data: any, index: number) => ({
//       length: VIEWPORT_HEIGHT,
//       offset: VIEWPORT_HEIGHT * index,
//       index,
//     }),
//     []
//   );

//   // Optimized FlatList props
//   const mainFlatListProps = useMemo(
//     () => ({
//       ref: flatListRef,
//       data: enhancedData,
//       renderItem: renderVideoItem,
//       keyExtractor,
//       getItemLayout,
//       pagingEnabled: true,
//       snapToAlignment: "start" as const,
//       snapToInterval: VIEWPORT_HEIGHT,
//       decelerationRate: "fast" as const,
//       showsVerticalScrollIndicator: false,
//       viewabilityConfig,
//       onViewableItemsChanged,
//       onScrollBeginDrag,
//       onScrollEndDrag,
//       removeClippedSubviews: true,
//       maxToRenderPerBatch: 1,
//       windowSize: 2,
//       initialNumToRender: 1,
//       bounces: false,
//       scrollEventThrottle: 32,
//       maintainVisibleContentPosition: null,
//       keyboardShouldPersistTaps: "handled" as const,
//       keyboardDismissMode: "interactive" as const,
//       updateCellsBatchingPeriod: 50,
//       disableIntervalMomentum: true,
//       snapToStart: true,
//     }),
//     [
//       enhancedData,
//       renderVideoItem,
//       keyExtractor,
//       getItemLayout,
//       viewabilityConfig,
//       onViewableItemsChanged,
//       onScrollBeginDrag,
//       onScrollEndDrag,
//     ]
//   );

//   const commentsListProps = useMemo(
//     () => ({
//       ref: commentsListRef,
//       data: lessonComments,
//       style: { flex: 1 },
//       contentContainerStyle: {
//         padding: 24,
//         paddingBottom: 20,
//         flexGrow: lessonComments?.length === 0 ? 1 : 0,
//       },
//       showsVerticalScrollIndicator: true,
//       bounces: true,
//       alwaysBounceVertical: false,
//       scrollEventThrottle: 16,
//       keyboardShouldPersistTaps: "handled" as const,
//       keyboardDismissMode: "interactive" as const,
//       nestedScrollEnabled: true,
//       scrollEnabled: true,
//       directionalLockEnabled: false,
//       initialNumToRender: 8,
//       maxToRenderPerBatch: 8,
//       updateCellsBatchingPeriod: 100,
//       windowSize: 8,
//       removeClippedSubviews: Platform.OS === "android",
//       renderItem: renderCommentItem,
//       keyExtractor: commentKeyExtractor,
//       ListFooterComponent: CommentListFooter,
//       ListEmptyComponent: EmptyComments,
//     }),
//     [lessonComments, renderCommentItem, commentKeyExtractor]
//   );

//   // Platform-specific wrapper
//   const MainContentWrapper = useMemo(() => {
//     return Platform.OS === "ios"
//       ? ({ children }: { children: React.ReactNode }) => (
//           <KeyboardAvoidingView
//             style={{ flex: 1 }}
//             behavior="padding"
//             keyboardVerticalOffset={insets.top}
//           >
//             <View style={{ height: VIEWPORT_HEIGHT }}>{children}</View>
//           </KeyboardAvoidingView>
//         )
//       : ({ children }: { children: React.ReactNode }) => (
//           <View style={{ flex: 1 }}>
//             <View style={{ height: VIEWPORT_HEIGHT }}>{children}</View>
//           </View>
//         );
//   }, [insets.top]);

//   // Cleanup on unmount
//   useEffect(() => {
//     return () => {
//       if (scrollTimeout.current) {
//         clearTimeout(scrollTimeout.current);
//       }
//     };
//   }, []);

//   return (
//     <>
//       <MainContentWrapper>
//         {isLoading ? (
//           <LoadingSpinner />
//         ) : (
//           homeLessonVideos &&
//           homeLessonVideos.length > 0 && <FlatList {...mainFlatListProps} />
//         )}
//       </MainContentWrapper>

//       <BottomSheet
//         isVisible={isBottomSheetVisible}
//         onClose={handleCloseBottomSheet}
//         enablePanDownToClose={true}
//         avoidKeyboard={true}
//       >
//         <KeyboardAvoidingView
//           style={{ flex: 1 }}
//           behavior={Platform.OS === "ios" ? "padding" : undefined}
//           keyboardVerticalOffset={Platform.OS === "ios" ? 120 : 0}
//         >
//           <View style={{ flex: 1, paddingHorizontal: 0 }}>
//             {isCommentLoading ? (
//               <LoadingSpinner />
//             ) : (
//               <View style={{ flex: 1 }}>
//                 <FlatList {...commentsListProps} />
//               </View>
//             )}

//             {/* Comment Input */}
//             <View
//               style={{
//                 paddingTop: 12,
//                 paddingBottom: Platform.OS === "ios" ? insets.bottom : 16,
//               }}
//               className="dark:bg-black dark:border-gray-800"
//             >
//               <AddCommentToALesson
//                 onComment={handleCommentOnLesson}
//                 isCommenting={isCommenting}
//                 comment={comment}
//                 setComment={setComment}
//               />
//             </View>
//           </View>
//         </KeyboardAvoidingView>
//       </BottomSheet>
//     </>
//   );
// }

// export default memo(HomeScreen);
import BottomSheet from "@/components/common/bottom-sheet/bottom-sheet";
import AddCommentToALesson from "@/components/common/comments/add-comment-to-lesson";
import CommentCard from "@/components/common/comments/comment-card";
import VideoPlayer from "@/components/common/lessons/video/home-video-player";
import {
  commentOnLesson,
  getHomeLessonVideos,
  getLessonComments,
  likeAComment,
  likeALesson,
} from "@/state/lessons/lesson.slice";
import { HomeLessonVideo, LessonComment } from "@/types/lessons";
import React, {
  memo,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";

import {
  ActivityIndicator,
  Dimensions,
  FlatList,
  InteractionManager,
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  StatusBar,
  Text,
  View,
} from "react-native";

import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useDispatch, useSelector } from "react-redux";

// Constants
const { height: screenHeight, width: screenWidth } = Dimensions.get("window");
const statusBarHeight =
  Platform.OS === "android" ? StatusBar.currentHeight || 0 : 0;

const getViewportHeight = () => {
  if (Platform.OS === "ios") {
    return screenHeight - 148;
  } else {
    return screenHeight - (statusBarHeight + 56);
  }
};

const VIEWPORT_HEIGHT = getViewportHeight();

// Memoized components
const LoadingSpinner = memo(() => (
  <View className="flex-1 justify-center items-center bg-white dark:bg-black">
    <ActivityIndicator size="large" className="dark:text-white" />
  </View>
));

const EmptyComments = memo(() => (
  <View className="flex-1 items-center justify-center py-20">
    <Text className="text-gray-500 dark:text-gray-400 text-center">
      No comments yet. Be the first to comment!
    </Text>
  </View>
));

const CommentListFooter = memo(() => <View style={{ height: 20 }} />);

// Optimized Comment Item
const CommentItem = memo(
  ({
    item,
    onLikeComment,
  }: {
    item: LessonComment;
    onLikeComment: (id: string, isLiked: boolean) => void;
  }) => {
    const handleLike = useCallback(() => {
      onLikeComment(item.comment_id.toString(), item.is_liked);
    }, [item.comment_id, item.is_liked, onLikeComment]);

    return <CommentCard comment={item} handleLike={handleLike} />;
  }
);

// Highly optimized Video Item
const VideoItem = memo(
  ({
    item,
    index,
    isVisible,
    isBottomSheetVisible,
    onLikeLesson,
    onShowComments,
  }: {
    item: HomeLessonVideo;
    index: number;
    isVisible: boolean;
    isBottomSheetVisible: boolean;
    onLikeLesson: (id: string) => void;
    onShowComments: (id: string) => void;
  }) => {
    const handleLike = useCallback(() => {
      onLikeLesson(item.id.toString());
    }, [item.id, onLikeLesson]);

    const handleShowComments = useCallback(() => {
      onShowComments(item.id.toString());
    }, [item.id, onShowComments]);

    return (
      <View
        style={{
          height: VIEWPORT_HEIGHT,
          width: screenWidth,
          minHeight: VIEWPORT_HEIGHT,
        }}
        className="relative flex-1 bg-white dark:bg-black"
      >
        <VideoPlayer
          item={{ ...item, isVisible }}
          onLikeOrUnlikeLesson={handleLike}
          isBottomSheetVisible={isBottomSheetVisible}
          onShowComments={handleShowComments}
          isFirstVideo={index === 0}
        />
      </View>
    );
  },
  (prevProps, nextProps) => {
    // Custom comparison function for better performance
    return (
      prevProps.item.id === nextProps.item.id &&
      prevProps.isVisible === nextProps.isVisible &&
      prevProps.isBottomSheetVisible === nextProps.isBottomSheetVisible &&
      prevProps.item.is_liked === nextProps.item.is_liked
    );
  }
);

function HomeScreen() {
  const dispatch = useDispatch();
  const flatListRef = useRef<FlatList>(null);
  const commentsListRef = useRef<FlatList>(null);
  const insets = useSafeAreaInsets();

  // Performance optimization refs
  const currentVisibleIndex = useRef(0);
  const isScrolling = useRef(false); // @ts-ignore
  const scrollTimeout = useRef<NodeJS.Timeout>();
  const isInitialized = useRef(false);

  // Simplified state management
  const [viewableItemIndex, setViewableItemIndex] = useState(0);
  const [lessonId, setLessonId] = useState<string>("");
  const [isBottomSheetVisible, setIsBottomSheetVisible] = useState(false);
  const [comment, setComment] = useState<string>("");

  // Redux state
  const {
    homeLessonVideos,
    isCommenting,
    success,
    isLoading,
    isCommentLoading,
    lessonComments,
  } = useSelector((state: any) => state.lessons);

  // Initialize data with proper loading management
  useEffect(() => {
    if (!isInitialized.current && !isLoading) {
      isInitialized.current = true;

      const task = InteractionManager.runAfterInteractions(() => {
        dispatch(getHomeLessonVideos() as any);
      });

      return () => task.cancel();
    }
  }, [dispatch, isLoading]);

  useEffect(() => {
    if (success) {
      setComment("");
    }
  }, [success]);

  // Optimized viewability handling with better debouncing
  const onViewableItemsChanged = useCallback(({ viewableItems }: any) => {
    if (!viewableItems.length) return;

    const newVisibleIndex = viewableItems[0].index;

    // Immediate update for current visible index (used by VideoPlayer)
    currentVisibleIndex.current = newVisibleIndex;

    // Clear existing timeout to prevent multiple updates
    if (scrollTimeout.current) {
      clearTimeout(scrollTimeout.current);
    }

    // Debounced state update for UI re-renders
    scrollTimeout.current = setTimeout(() => {
      if (currentVisibleIndex.current === newVisibleIndex) {
        setViewableItemIndex(newVisibleIndex);
        isScrolling.current = false;
      }
    }, 50); // Reduced timeout for better responsiveness
  }, []);

  // Optimized viewability config
  const viewabilityConfig = useMemo(
    () => ({
      itemVisiblePercentThreshold: 70,
      minimumViewTime: 100,
      waitForInteraction: false,
    }),
    []
  );

  // Enhanced data with better memoization
  const enhancedData = useMemo(() => {
    if (!homeLessonVideos?.length) return [];

    return homeLessonVideos.map((item: HomeLessonVideo, index: number) => ({
      ...item,
      // Ensure first video is visible by default, others follow currentVisibleIndex
      isVisible:
        index === 0
          ? viewableItemIndex === 0 || currentVisibleIndex.current === 0
          : index === currentVisibleIndex.current,
    }));
  }, [homeLessonVideos, viewableItemIndex]);

  // Optimized callback handlers
  const handleCommentOnLesson = useCallback(
    (content: string) => {
      if (!content.trim()) return;
      dispatch(commentOnLesson({ lessonId, content }) as any);
      setComment("");
    },
    [dispatch, lessonId]
  );

  const handleLikeLesson = useCallback(
    (id: string) => {
      dispatch(likeALesson(id) as any);
    },
    [dispatch]
  );

  const handleShowComments = useCallback(
    (id: string) => {
      dispatch(getLessonComments(id) as any);
      setLessonId(id);
      setIsBottomSheetVisible(true);
    },
    [dispatch]
  );

  const handleLikeComment = useCallback(
    (id: string, isLiked: boolean) => {
      dispatch(likeAComment({ id, isLiked }) as any);
    },
    [dispatch]
  );

  const handleCloseBottomSheet = useCallback(() => {
    Keyboard.dismiss();
    setIsBottomSheetVisible(false);
  }, []);

  // Scroll event handlers
  const onScrollBeginDrag = useCallback(() => {
    isScrolling.current = true;
  }, []);

  const onScrollEndDrag = useCallback(() => {
    setTimeout(() => {
      isScrolling.current = false;
    }, 50);
  }, []);

  // Optimized render functions
  const renderVideoItem = useCallback(
    ({ item, index }: { item: HomeLessonVideo; index: number }) => (
      <VideoItem
        key={`video-${item.id}`}
        item={item}
        index={index}
        isVisible={index === viewableItemIndex}
        isBottomSheetVisible={isBottomSheetVisible}
        onLikeLesson={handleLikeLesson}
        onShowComments={handleShowComments}
      />
    ),
    [
      viewableItemIndex,
      isBottomSheetVisible,
      handleLikeLesson,
      handleShowComments,
    ]
  );

  const renderCommentItem = useCallback(
    ({ item }: { item: LessonComment }) => (
      <CommentItem
        key={`comment-${item.comment_id}`}
        item={item}
        onLikeComment={handleLikeComment}
      />
    ),
    [handleLikeComment]
  );

  // Key extractors
  const keyExtractor = useCallback(
    (item: HomeLessonVideo) => `video-${item.id}`,
    []
  );

  const commentKeyExtractor = useCallback(
    (item: LessonComment) => `comment-${item.comment_id}`,
    []
  );

  // Item layout for better performance
  const getItemLayout = useCallback(
    (data: any, index: number) => ({
      length: VIEWPORT_HEIGHT,
      offset: VIEWPORT_HEIGHT * index,
      index,
    }),
    []
  );

  // Main FlatList configuration
  const mainFlatListProps = useMemo(
    () => ({
      ref: flatListRef,
      data: enhancedData,
      renderItem: renderVideoItem,
      keyExtractor,
      getItemLayout,
      pagingEnabled: true,
      snapToAlignment: "start" as const,
      snapToInterval: VIEWPORT_HEIGHT,
      decelerationRate: "fast" as const,
      showsVerticalScrollIndicator: false,
      viewabilityConfig,
      onViewableItemsChanged,
      onScrollBeginDrag,
      onScrollEndDrag,
      removeClippedSubviews: Platform.OS === "android",
      maxToRenderPerBatch: 1,
      windowSize: 3, // Slightly increased for smoother scrolling
      initialNumToRender: 1,
      bounces: false,
      scrollEventThrottle: 16, // Reduced for better responsiveness
      maintainVisibleContentPosition: null,
      keyboardShouldPersistTaps: "handled" as const,
      keyboardDismissMode: "interactive" as const,
      updateCellsBatchingPeriod: 50,
      disableIntervalMomentum: true,
      snapToStart: true,
    }),
    [
      enhancedData,
      renderVideoItem,
      keyExtractor,
      getItemLayout,
      viewabilityConfig,
      onViewableItemsChanged,
      onScrollBeginDrag,
      onScrollEndDrag,
    ]
  );

  // Comments list configuration
  const commentsListProps = useMemo(
    () => ({
      ref: commentsListRef,
      data: lessonComments,
      style: { flex: 1 },
      contentContainerStyle: {
        padding: 24,
        paddingBottom: 20,
        flexGrow: lessonComments?.length === 0 ? 1 : 0,
      },
      showsVerticalScrollIndicator: true,
      bounces: true,
      alwaysBounceVertical: false,
      scrollEventThrottle: 16,
      keyboardShouldPersistTaps: "handled" as const,
      keyboardDismissMode: "interactive" as const,
      nestedScrollEnabled: true,
      scrollEnabled: true,
      directionalLockEnabled: false,
      initialNumToRender: 10,
      maxToRenderPerBatch: 10,
      updateCellsBatchingPeriod: 100,
      windowSize: 10,
      removeClippedSubviews: Platform.OS === "android",
      renderItem: renderCommentItem,
      keyExtractor: commentKeyExtractor,
      ListFooterComponent: CommentListFooter,
      ListEmptyComponent: EmptyComments,
    }),
    [lessonComments, renderCommentItem, commentKeyExtractor]
  );

  // Platform-specific wrapper
  const MainContentWrapper = useMemo(
    () =>
      Platform.OS === "ios"
        ? ({ children }: { children: React.ReactNode }) => (
            <KeyboardAvoidingView
              style={{ flex: 1 }}
              behavior="padding"
              keyboardVerticalOffset={insets.top}
            >
              <View style={{ height: VIEWPORT_HEIGHT }}>{children}</View>
            </KeyboardAvoidingView>
          )
        : ({ children }: { children: React.ReactNode }) => (
            <View style={{ flex: 1 }}>
              <View style={{ height: VIEWPORT_HEIGHT }}>{children}</View>
            </View>
          ),
    [insets.top]
  );

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (scrollTimeout.current) {
        clearTimeout(scrollTimeout.current);
      }
    };
  }, []);

  // Early return for loading state
  if (isLoading && !homeLessonVideos?.length) {
    return <LoadingSpinner />;
  }

  // Early return for empty data
  if (!homeLessonVideos?.length && !isLoading) {
    return (
      <View className="flex-1 justify-center items-center bg-white dark:bg-black">
        <Text className="text-gray-500 dark:text-gray-400 text-center">
          No videos available
        </Text>
      </View>
    );
  }

  return (
    <>
      <MainContentWrapper>
        <FlatList {...mainFlatListProps} />
      </MainContentWrapper>

      <BottomSheet
        isVisible={isBottomSheetVisible}
        onClose={handleCloseBottomSheet}
        enablePanDownToClose={true}
        avoidKeyboard={true}
      >
        <KeyboardAvoidingView
          style={{ flex: 1 }}
          behavior={Platform.OS === "ios" ? "padding" : undefined}
          keyboardVerticalOffset={Platform.OS === "ios" ? 120 : 0}
        >
          <View style={{ flex: 1, paddingHorizontal: 0 }}>
            {isCommentLoading ? (
              <LoadingSpinner />
            ) : (
              <View style={{ flex: 1 }}>
                <FlatList {...commentsListProps} />
              </View>
            )}

            {/* Comment Input */}
            <View
              style={{
                paddingTop: 12,
                paddingBottom: Platform.OS === "ios" ? insets.bottom : 16,
              }}
              className="dark:bg-black dark:border-gray-800"
            >
              <AddCommentToALesson
                onComment={handleCommentOnLesson}
                isCommenting={isCommenting}
                comment={comment}
                setComment={setComment}
              />
            </View>
          </View>
        </KeyboardAvoidingView>
      </BottomSheet>
    </>
  );
}

export default memo(HomeScreen);
