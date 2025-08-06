/* eslint-disable react/display-name */
// import BottomSheet from "@/components/common/bottom-sheet/bottom-sheet";
// import AddCommentToALesson from "@/components/common/comments/add-comment-to-lesson";
// import CommentCard from "@/components/common/comments/comment-card";
// import CourseCompletedModal from "@/components/common/lessons/course-completed";
// import LessonQuizModal from "@/components/common/lessons/lesson-quiz-modal";
// import LessonVideoPlayer from "@/components/common/lessons/video/lesson-video-player";
// import {
//   commentOnLesson,
//   getCourseLessons,
//   getLessonComments,
//   getLessonQuiz,
//   likeAComment,
//   likeALesson,
//   reset,
//   submitQuiz,
// } from "@/state/lessons/lesson.slice";
// import { CourseLesson, HomeLessonVideo, LessonComment } from "@/types/lessons";
// import { router, useGlobalSearchParams } from "expo-router";
// import React, { useCallback, useMemo, useRef, useState } from "react";
// import {
//   ActivityIndicator,
//   Dimensions,
//   FlatList,
//   Keyboard,
//   KeyboardAvoidingView,
//   Platform,
//   Text,
//   View,
// } from "react-native";
// import { KeyboardAwareScrollView } from "react-native-keyboard-controller";
// import { useSafeAreaInsets } from "react-native-safe-area-context";
// import { useDispatch, useSelector } from "react-redux";

// function LessonsScreen() {
//   const dispatch = useDispatch();
//   const { height: screenHeight } = Dimensions.get("window");
//   const commentsListRef = useRef(null);
//   const params = useGlobalSearchParams();
//   const flatListRef = useRef<FlatList>(null);
//   const insets = useSafeAreaInsets();

//   // Track which video is currently visible
//   const [viewableItemIndex, setViewableItemIndex] = useState(0);
//   const [lessonId, setLessonId] = useState<string>("");
//   const [isBottomSheetVisible, setIsBottomSheetVisible] = useState(false);
//   const [comment, setComment] = React.useState<string>("");
//   const [isVideoEnded, setIsVideoEnded] = useState(false);
//   const [hasSubmittedQuiz, setHasSubmittedQuiz] = useState(false);
//   const [isLessonQuizModalVisible, setIsLessonQuizModalVisible] =
//     useState(false);
//   const [isCourseCompletedModalVisible, setIsCourseCompletedModalVisible] =
//     useState(false);
//   const [quizAnswers, setQuizAnswers] = useState<any>({});
//   const [quizId, setQuizId] = useState<string>("");

//   const {
//     courseLessons,
//     isCommenting,
//     success,
//     isLoading,
//     isCommentLoading,
//     lessonComments,
//     lessonQuizQuestions,
//     isLoadingLessonQuiz,
//     isLessonQuizSuccess,
//     isSubmittingQuiz,
//     quizScore,
//     isQuizSubmitted,
//   } = useSelector((state: any) => state.lessons);

//   React.useEffect(() => {
//     // @ts-ignore
//     dispatch(getCourseLessons(params.id));
//   }, []);

//   React.useEffect(() => {
//     if (success) {
//       setComment("");
//     }

//     if (isQuizSubmitted && hasSubmittedQuiz) {
//       const nextIndex = viewableItemIndex + 1;
//       if (nextIndex < courseLessons.length) {
//         flatListRef.current?.scrollToIndex({
//           index: nextIndex,
//           animated: true,
//         });
//       }
//       setIsLessonQuizModalVisible(false);
//       setQuizId("");
//       dispatch(reset());
//     }
//   }, [success, isQuizSubmitted, hasSubmittedQuiz, viewableItemIndex, dispatch]);

//   // scroll to first unwatched lesson
//   React.useEffect(() => {
//     if (courseLessons && courseLessons.length > 0) {
//       const firstUnwatchedIndex = courseLessons.findIndex(
//         (lesson: CourseLesson) => lesson.watched === false
//       );

//       if (firstUnwatchedIndex !== -1) {
//         setViewableItemIndex(firstUnwatchedIndex);

//         setTimeout(() => {
//           flatListRef.current?.scrollToIndex({
//             index: firstUnwatchedIndex,
//             animated: false,
//           });
//         }, 100);
//       }
//     }
//   }, [courseLessons]);

//   // This callback is triggered when items become visible in the FlatList
//   const onViewableItemsChanged = useRef(({ viewableItems }: any) => {
//     if (viewableItems.length > 0) {
//       setViewableItemIndex(viewableItems[0].index);
//       setHasSubmittedQuiz(false);
//     }
//   });

//   // Configure the viewability config
//   const viewabilityConfig = useRef({
//     itemVisiblePercentThreshold: 50,
//   });

//   // Memoize the enhanced data to prevent unnecessary re-renders
//   const enhancedData = useMemo(() => {
//     if (!courseLessons || courseLessons.length === 0) return [];

//     return courseLessons.map((item: HomeLessonVideo, index: number) => ({
//       ...item,
//       isVisible: index === viewableItemIndex,
//     }));
//   }, [courseLessons, viewableItemIndex]);

//   const handleCommentOnLesson = useCallback(
//     (content: string) => {
//       // @ts-ignore
//       dispatch(commentOnLesson({ lessonId, content }));
//     },
//     [dispatch, lessonId]
//   );

//   const handleSubmitQuiz = useCallback(() => {
//     // @ts-ignore
//     dispatch(submitQuiz({ answers: quizAnswers, quiz_id: quizId }));
//   }, [dispatch, quizAnswers, quizId]);

//   // Memoize the renderItem function to prevent unnecessary re-renders
//   const renderItem = useCallback(
//     ({ item, index }: { item: CourseLesson; index: number }) => (
//       <View
//         key={item.id}
//         style={{
//           height: screenHeight,
//         }}
//       >
//         <LessonVideoPlayer
//           item={{ ...item }}
//           isQuizVisible={isLessonQuizModalVisible}
//           isCourseCompletedModalVisible={isCourseCompletedModalVisible}
//           onVideoEnd={() => {
//             const nextIndex = index + 1;
//             const currentLesson = courseLessons[index];

//             const hasQuiz = currentLesson.quiz_questions?.length > 0;

//             if (hasQuiz && !hasSubmittedQuiz) {
//               setIsLessonQuizModalVisible(true);

//               const id = currentLesson.quiz_questions[0].id.toString();
//               setQuizId(id);

//               dispatch(
//                 // @ts-ignore
//                 getLessonQuiz(id)
//               );
//               return;
//             }

//             if (nextIndex < courseLessons.length) {
//               flatListRef.current?.scrollToIndex({
//                 index: nextIndex,
//                 animated: true,
//               });
//             } else if (nextIndex === courseLessons.length) {
//               setIsCourseCompletedModalVisible(true);
//             }
//           }}
//           onVideoStart={() => setIsVideoEnded(false)} // @ts-ignore
//           onLikeOrUnlikeLesson={() => dispatch(likeALesson(item.id.toString()))}
//           showLessonQuizModal={() => {
//             if (item.quiz_questions.length > 0) {
//               // @ts-ignore
//               dispatch(getLessonQuiz(item.quiz_questions[0].id.toString()));
//               setIsLessonQuizModalVisible(true);
//             }
//           }}
//           onShowComments={() => {
//             // @ts-ignore
//             dispatch(getLessonComments(item.id.toString()));
//             setLessonId(item.id.toString());
//             setIsBottomSheetVisible(true);
//           }}
//         />
//       </View>
//     ),
//     [
//       screenHeight,
//       isLessonQuizModalVisible,
//       courseLessons,
//       hasSubmittedQuiz,
//       dispatch,
//     ]
//   );

//   // Memoize keyExtractor to use stable keys
//   const keyExtractor = useCallback(
//     (item: CourseLesson) => item.id?.toString() || "",
//     []
//   );

//   return (
//     <KeyboardAvoidingView
//       style={{ flex: 1 }}
//       behavior={Platform.OS === "ios" ? "padding" : "height"}
//       keyboardVerticalOffset={Platform.OS === "ios" ? insets.top : 0}
//     >
//       <KeyboardAwareScrollView
//         bottomOffset={Platform.OS === "ios" ? 100 : 62}
//         contentContainerStyle={{ flex: 1 }}
//         enableOnAndroid={true}
//         enableAutomaticScroll={true}
//         extraScrollHeight={Platform.OS === "ios" ? 20 : 0}
//         keyboardShouldPersistTaps="handled"
//         style={{ flex: 1 }}
//       >
//         {isLoading ? (
//           <View className="flex-1 justify-center items-center bg-white dark:bg-black">
//             <ActivityIndicator size="large" className="dark:text-white" />
//           </View>
//         ) : (
//           courseLessons && (
//             <View className="flex-1 w-full bg-white dark:bg-black">
//               <FlatList
//                 ref={flatListRef}
//                 data={enhancedData}
//                 renderItem={renderItem}
//                 keyExtractor={keyExtractor}
//                 pagingEnabled
//                 snapToAlignment="start"
//                 decelerationRate="fast"
//                 scrollEnabled={isVideoEnded}
//                 style={{ flex: 1 }}
//                 showsVerticalScrollIndicator={false}
//                 viewabilityConfig={viewabilityConfig.current}
//                 onViewableItemsChanged={onViewableItemsChanged.current}
//                 getItemLayout={(data, index) => ({
//                   length: screenHeight,
//                   offset: screenHeight * index,
//                   index,
//                 })}
//                 keyboardShouldPersistTaps="handled"
//                 keyboardDismissMode="interactive"
//               />
//             </View>
//           )
//         )}
//       </KeyboardAwareScrollView>

//       <BottomSheet
//         isVisible={isBottomSheetVisible}
//         onClose={() => {
//           Keyboard.dismiss();
//           setIsBottomSheetVisible(false);
//         }}
//         title="Comments"
//         enablePanDownToClose={true}
//         avoidKeyboard={true}
//       >
//         <KeyboardAvoidingView
//           style={{ flex: 1 }}
//           behavior={Platform.OS === "ios" ? "padding" : "height"}
//           keyboardVerticalOffset={Platform.OS === "ios" ? 120 : 0}
//         >
//           <View style={{ flex: 1, paddingHorizontal: 0 }}>
//             {isCommentLoading ? (
//               <View className="flex-1 items-center justify-center">
//                 <ActivityIndicator size="large" className="dark:text-white" />
//               </View>
//             ) : (
//               <View style={{ flex: 1 }}>
//                 <FlatList
//                   ref={commentsListRef}
//                   data={lessonComments}
//                   style={{ flex: 1 }}
//                   contentContainerStyle={{
//                     padding: 16,
//                     paddingBottom: 20,
//                     flexGrow: lessonComments?.length === 0 ? 1 : 0,
//                   }}
//                   showsVerticalScrollIndicator={true}
//                   bounces={true}
//                   alwaysBounceVertical={false}
//                   scrollEventThrottle={16}
//                   keyboardShouldPersistTaps="handled"
//                   keyboardDismissMode="interactive"
//                   nestedScrollEnabled={true}
//                   scrollEnabled={true}
//                   directionalLockEnabled={false}
//                   // Performance optimizations
//                   initialNumToRender={10}
//                   maxToRenderPerBatch={10}
//                   updateCellsBatchingPeriod={100}
//                   windowSize={10}
//                   removeClippedSubviews={Platform.OS === "android"}
//                   renderItem={({ item }: { item: LessonComment }) => (
//                     <CommentCard
//                       key={item.comment_id?.toString()}
//                       comment={item}
//                       handleLike={() => {
//                         dispatch(
//                           // @ts-ignore
//                           likeAComment({
//                             id: item.comment_id.toString(),
//                             isLiked: item.is_liked,
//                           })
//                         );
//                       }}
//                     />
//                   )}
//                   keyExtractor={(item) => item.comment_id.toString()}
//                   ListFooterComponent={() => <View style={{ height: 20 }} />}
//                   ListEmptyComponent={() => (
//                     <View className="flex-1 items-center justify-center py-20">
//                       <Text className="text-gray-500 dark:text-gray-400 text-center">
//                         No comments yet. Be the first to comment!
//                       </Text>
//                     </View>
//                   )}
//                 />
//               </View>
//             )}

//             {/* Input at the bottom - outside of FlatList to prevent keyboard issues */}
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

//       <LessonQuizModal
//         visible={isLessonQuizModalVisible}
//         onClose={() => {
//           setHasSubmittedQuiz(true);
//           setIsLessonQuizModalVisible(false);
//           const nextIndex = viewableItemIndex + 1;
//           if (nextIndex < courseLessons.length) {
//             flatListRef.current?.scrollToIndex({
//               index: nextIndex,
//               animated: true,
//             });
//           } else {
//             router.push("/(dashboard)");
//           }
//         }}
//         onSubmit={handleSubmitQuiz}
//         isLoading={isLoadingLessonQuiz}
//         isSuccess={isLessonQuizSuccess}
//         questions={lessonQuizQuestions}
//         quizScore={quizScore}
//         isQuizSubmitting={isSubmittingQuiz}
//         setQuizAnswers={setQuizAnswers}
//       />

//       <CourseCompletedModal
//         visible={isCourseCompletedModalVisible}
//         onClose={() => {
//           setIsCourseCompletedModalVisible(false);
//           router.push("/(dashboard)");
//         }}
//       />
//     </KeyboardAvoidingView>
//   );
// }

// export default React.memo(LessonsScreen);
// import BottomSheet from "@/components/common/bottom-sheet/bottom-sheet";
// import AddCommentToALesson from "@/components/common/comments/add-comment-to-lesson";
// import CommentCard from "@/components/common/comments/comment-card";
// import CourseCompletedModal from "@/components/common/lessons/course-completed";
// import LessonQuizModal from "@/components/common/lessons/lesson-quiz-modal";
// import LessonVideoPlayer from "@/components/common/lessons/video/lesson-video-player";
// import {
//   commentOnLesson,
//   getCourseLessons,
//   getLessonComments,
//   getLessonQuiz,
//   likeAComment,
//   likeALesson,
//   reset,
//   submitQuiz,
// } from "@/state/lessons/lesson.slice";
// import { CourseLesson, HomeLessonVideo, LessonComment } from "@/types/lessons";
// import { router, useGlobalSearchParams } from "expo-router";
// import React, { useCallback, useMemo, useRef, useState } from "react";
// import {
//   ActivityIndicator,
//   Dimensions,
//   FlatList,
//   Keyboard,
//   KeyboardAvoidingView,
//   Platform,
//   Text,
//   View,
// } from "react-native";
// import { useSafeAreaInsets } from "react-native-safe-area-context";
// import { useDispatch, useSelector } from "react-redux";

// function LessonsScreen() {
//   const dispatch = useDispatch();
//   const { height: screenHeight } = Dimensions.get("window");
//   const commentsListRef = useRef(null);
//   const params = useGlobalSearchParams();
//   const flatListRef = useRef<FlatList>(null);
//   const insets = useSafeAreaInsets();

//   // Track which video is currently visible
//   const [viewableItemIndex, setViewableItemIndex] = useState(0);
//   const [lessonId, setLessonId] = useState<string>("");
//   const [isBottomSheetVisible, setIsBottomSheetVisible] = useState(false);
//   const [comment, setComment] = React.useState<string>("");
//   const [isVideoEnded, setIsVideoEnded] = useState(false);
//   const [hasSubmittedQuiz, setHasSubmittedQuiz] = useState(false);
//   const [isLessonQuizModalVisible, setIsLessonQuizModalVisible] =
//     useState(false);
//   const [isCourseCompletedModalVisible, setIsCourseCompletedModalVisible] =
//     useState(false);
//   const [quizAnswers, setQuizAnswers] = useState<any>({});
//   const [quizId, setQuizId] = useState<string>("");

//   const {
//     courseLessons,
//     isCommenting,
//     success,
//     isLoading,
//     isCommentLoading,
//     lessonComments,
//     lessonQuizQuestions,
//     isLoadingLessonQuiz,
//     isLessonQuizSuccess,
//     isSubmittingQuiz,
//     quizScore,
//     isQuizSubmitted,
//   } = useSelector((state: any) => state.lessons);

//   React.useEffect(() => {
//     // @ts-ignore
//     dispatch(getCourseLessons(params.id));
//   }, []);

//   React.useEffect(() => {
//     if (success) {
//       setComment("");
//     }

//     if (isQuizSubmitted && hasSubmittedQuiz) {
//       const nextIndex = viewableItemIndex + 1;
//       if (nextIndex < courseLessons.length) {
//         flatListRef.current?.scrollToIndex({
//           index: nextIndex,
//           animated: true,
//         });
//       }
//       setIsLessonQuizModalVisible(false);
//       setQuizId("");
//       dispatch(reset());
//     }
//   }, [success, isQuizSubmitted, hasSubmittedQuiz, viewableItemIndex, dispatch]);

//   // scroll to first unwatched lesson
//   React.useEffect(() => {
//     if (courseLessons && courseLessons.length > 0) {
//       const firstUnwatchedIndex = courseLessons.findIndex(
//         (lesson: CourseLesson) => lesson.watched === false
//       );

//       if (firstUnwatchedIndex !== -1) {
//         setViewableItemIndex(firstUnwatchedIndex);

//         setTimeout(() => {
//           flatListRef.current?.scrollToIndex({
//             index: firstUnwatchedIndex,
//             animated: false,
//           });
//         }, 100);
//       }
//     }
//   }, [courseLessons]);

//   // This callback is triggered when items become visible in the FlatList
//   const onViewableItemsChanged = useRef(({ viewableItems }: any) => {
//     if (viewableItems.length > 0) {
//       setViewableItemIndex(viewableItems[0].index);
//       setHasSubmittedQuiz(false);
//     }
//   });

//   // Configure the viewability config
//   const viewabilityConfig = useRef({
//     itemVisiblePercentThreshold: 50,
//   });

//   // Memoize the enhanced data to prevent unnecessary re-renders
//   const enhancedData = useMemo(() => {
//     if (!courseLessons || courseLessons.length === 0) return [];

//     return courseLessons.map((item: HomeLessonVideo, index: number) => ({
//       ...item,
//       isVisible: index === viewableItemIndex,
//     }));
//   }, [courseLessons, viewableItemIndex]);

//   const handleCommentOnLesson = useCallback(
//     (content: string) => {
//       // @ts-ignore
//       dispatch(commentOnLesson({ lessonId, content }));
//     },
//     [dispatch, lessonId]
//   );

//   const handleSubmitQuiz = useCallback(() => {
//     // @ts-ignore
//     dispatch(submitQuiz({ answers: quizAnswers, quiz_id: quizId }));
//   }, [dispatch, quizAnswers, quizId]);

//   // Memoize the renderItem function to prevent unnecessary re-renders
//   const renderItem = useCallback(
//     ({ item, index }: { item: CourseLesson; index: number }) => (
//       <View
//         key={item.id}
//         style={{
//           height: screenHeight,
//         }}
//       >
//         <LessonVideoPlayer
//           item={{ ...item }}
//           isQuizVisible={isLessonQuizModalVisible}
//           isCourseCompletedModalVisible={isCourseCompletedModalVisible}
//           onVideoEnd={() => {
//             const nextIndex = index + 1;
//             const currentLesson = courseLessons[index];

//             const hasQuiz = currentLesson.quiz_questions?.length > 0;

//             if (hasQuiz && !hasSubmittedQuiz) {
//               setIsLessonQuizModalVisible(true);

//               const id = currentLesson.quiz_questions[0].id.toString();
//               setQuizId(id);

//               dispatch(
//                 // @ts-ignore
//                 getLessonQuiz(id)
//               );
//               return;
//             }

//             if (nextIndex < courseLessons.length) {
//               flatListRef.current?.scrollToIndex({
//                 index: nextIndex,
//                 animated: true,
//               });
//             } else if (nextIndex === courseLessons.length) {
//               setIsCourseCompletedModalVisible(true);
//             }
//           }}
//           onVideoStart={() => setIsVideoEnded(false)} // @ts-ignore
//           onLikeOrUnlikeLesson={() => dispatch(likeALesson(item.id.toString()))}
//           showLessonQuizModal={() => {
//             if (item.quiz_questions.length > 0) {
//               // @ts-ignore
//               dispatch(getLessonQuiz(item.quiz_questions[0].id.toString()));
//               setIsLessonQuizModalVisible(true);
//             }
//           }}
//           onShowComments={() => {
//             // @ts-ignore
//             dispatch(getLessonComments(item.id.toString()));
//             setLessonId(item.id.toString());
//             setIsBottomSheetVisible(true);
//           }}
//         />
//       </View>
//     ),
//     [
//       screenHeight,
//       isLessonQuizModalVisible,
//       courseLessons,
//       hasSubmittedQuiz,
//       dispatch,
//     ]
//   );

//   // Memoize keyExtractor to use stable keys
//   const keyExtractor = useCallback(
//     (item: CourseLesson) => item.id?.toString() || "",
//     []
//   );

//   return (
//     <>
//       {Platform.OS === "ios" ? (
//         <KeyboardAvoidingView
//           style={{ flex: 1 }}
//           behavior="padding"
//           keyboardVerticalOffset={insets.top}
//         >
//           <View style={{ flex: 1 }}>
//             {isLoading ? (
//               <View className="flex-1 justify-center items-center bg-white dark:bg-black">
//                 <ActivityIndicator size="large" className="dark:text-white" />
//               </View>
//             ) : (
//               courseLessons && (
//                 <View className="flex-1 w-full bg-white dark:bg-black">
//                   <FlatList
//                     ref={flatListRef}
//                     data={enhancedData}
//                     renderItem={renderItem}
//                     keyExtractor={keyExtractor}
//                     pagingEnabled
//                     snapToAlignment="start"
//                     decelerationRate="fast"
//                     scrollEnabled={isVideoEnded}
//                     style={{ flex: 1 }}
//                     showsVerticalScrollIndicator={false}
//                     viewabilityConfig={viewabilityConfig.current}
//                     onViewableItemsChanged={onViewableItemsChanged.current}
//                     getItemLayout={(data, index) => ({
//                       length: screenHeight,
//                       offset: screenHeight * index,
//                       index,
//                     })}
//                     keyboardShouldPersistTaps="handled"
//                     keyboardDismissMode="interactive"
//                   />
//                 </View>
//               )
//             )}
//           </View>
//         </KeyboardAvoidingView>
//       ) : (
//         <View style={{ flex: 1 }}>
//           {isLoading ? (
//             <View className="flex-1 justify-center items-center bg-white dark:bg-black">
//               <ActivityIndicator size="large" className="dark:text-white" />
//             </View>
//           ) : (
//             courseLessons && (
//               <View className="flex-1 w-full bg-white dark:bg-black">
//                 <FlatList
//                   ref={flatListRef}
//                   data={enhancedData}
//                   renderItem={renderItem}
//                   keyExtractor={keyExtractor}
//                   pagingEnabled
//                   snapToAlignment="start"
//                   decelerationRate="fast"
//                   scrollEnabled={isVideoEnded}
//                   style={{ flex: 1 }}
//                   showsVerticalScrollIndicator={false}
//                   viewabilityConfig={viewabilityConfig.current}
//                   onViewableItemsChanged={onViewableItemsChanged.current}
//                   getItemLayout={(data, index) => ({
//                     length: screenHeight,
//                     offset: screenHeight * index,
//                     index,
//                   })}
//                   keyboardShouldPersistTaps="handled"
//                   keyboardDismissMode="interactive"
//                 />
//               </View>
//             )
//           )}
//         </View>
//       )}

//       <BottomSheet
//         isVisible={isBottomSheetVisible}
//         onClose={() => {
//           Keyboard.dismiss();
//           setIsBottomSheetVisible(false);
//         }}
//         title="Comments"
//         enablePanDownToClose={true}
//         avoidKeyboard={true}
//       >
//         <View style={{ flex: 1, paddingHorizontal: 0 }}>
//           {isCommentLoading ? (
//             <View className="flex-1 items-center justify-center">
//               <ActivityIndicator size="large" className="dark:text-white" />
//             </View>
//           ) : (
//             <View style={{ flex: 1 }}>
//               <FlatList
//                 ref={commentsListRef}
//                 data={lessonComments}
//                 style={{ flex: 1 }}
//                 contentContainerStyle={{
//                   padding: 24,
//                   paddingBottom: 20,
//                   flexGrow: lessonComments?.length === 0 ? 1 : 0,
//                 }}
//                 showsVerticalScrollIndicator={true}
//                 bounces={true}
//                 alwaysBounceVertical={false}
//                 scrollEventThrottle={16}
//                 keyboardShouldPersistTaps="handled"
//                 keyboardDismissMode="interactive"
//                 nestedScrollEnabled={true}
//                 scrollEnabled={true}
//                 directionalLockEnabled={false}
//                 // Performance optimizations
//                 initialNumToRender={10}
//                 maxToRenderPerBatch={10}
//                 updateCellsBatchingPeriod={100}
//                 windowSize={10}
//                 removeClippedSubviews={Platform.OS === "android"}
//                 renderItem={({ item }: { item: LessonComment }) => (
//                   <CommentCard
//                     key={item.comment_id?.toString()}
//                     comment={item}
//                     handleLike={() => {
//                       dispatch(
//                         // @ts-ignore
//                         likeAComment({
//                           id: item.comment_id.toString(),
//                           isLiked: item.is_liked,
//                         })
//                       );
//                     }}
//                   />
//                 )}
//                 keyExtractor={(item) => item.comment_id.toString()}
//                 ListFooterComponent={() => <View style={{ height: 20 }} />}
//                 ListEmptyComponent={() => (
//                   <View className="flex-1 items-center justify-center py-20">
//                     <Text className="text-gray-500 dark:text-gray-400 text-center">
//                       No comments yet. Be the first to comment!
//                     </Text>
//                   </View>
//                 )}
//               />
//             </View>
//           )}

//           {/* Input at the bottom - outside of FlatList to prevent keyboard issues */}
//           <View
//             style={{
//               paddingTop: 12,
//               paddingBottom: Platform.OS === "ios" ? insets.bottom : 16,
//             }}
//             className="dark:bg-black dark:border-gray-800"
//           >
//             <AddCommentToALesson
//               onComment={handleCommentOnLesson}
//               isCommenting={isCommenting}
//               comment={comment}
//               setComment={setComment}
//             />
//           </View>
//         </View>
//       </BottomSheet>

//       <LessonQuizModal
//         visible={isLessonQuizModalVisible}
//         onClose={() => {
//           setHasSubmittedQuiz(true);
//           setIsLessonQuizModalVisible(false);
//           const nextIndex = viewableItemIndex + 1;
//           if (nextIndex < courseLessons.length) {
//             flatListRef.current?.scrollToIndex({
//               index: nextIndex,
//               animated: true,
//             });
//           } else {
//             router.push("/(dashboard)");
//           }
//         }}
//         onSubmit={handleSubmitQuiz}
//         isLoading={isLoadingLessonQuiz}
//         isSuccess={isLessonQuizSuccess}
//         questions={lessonQuizQuestions}
//         quizScore={quizScore}
//         isQuizSubmitting={isSubmittingQuiz}
//         setQuizAnswers={setQuizAnswers}
//       />

//       <CourseCompletedModal
//         visible={isCourseCompletedModalVisible}
//         onClose={() => {
//           setIsCourseCompletedModalVisible(false);
//           router.push("/(dashboard)");
//         }}
//       />
//     </>
//   );
// }

// export default React.memo(LessonsScreen);

import BottomSheet from "@/components/common/bottom-sheet/bottom-sheet";
import AddCommentToALesson from "@/components/common/comments/add-comment-to-lesson";
import CommentCard from "@/components/common/comments/comment-card";
import CourseCompletedModal from "@/components/common/lessons/course-completed";
import LessonQuizModal from "@/components/common/lessons/lesson-quiz-modal";
import LessonVideoPlayer from "@/components/common/lessons/video/lesson-video-player";
import {
  commentOnLesson,
  getCourseLessons,
  getLessonComments,
  getLessonQuiz,
  likeAComment,
  likeALesson,
  reset,
  submitQuiz,
} from "@/state/lessons/lesson.slice";
import { CourseLesson, HomeLessonVideo, LessonComment } from "@/types/lessons";
import { router, useGlobalSearchParams } from "expo-router";
import React, {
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
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useDispatch, useSelector } from "react-redux";

// Memoized components for better performance
const LoadingSpinner = React.memo(() => (
  <View className="flex-1 justify-center items-center bg-white dark:bg-black">
    <ActivityIndicator size="large" className="dark:text-white" />
  </View>
));

const EmptyComments = React.memo(() => (
  <View className="flex-1 items-center justify-center py-20">
    <Text className="text-gray-500 dark:text-gray-400 text-center">
      No comments yet. Be the first to comment!
    </Text>
  </View>
));

const CommentListFooter = React.memo(() => <View style={{ height: 20 }} />);

// Optimized Comment Item with proper memoization
const CommentItem = React.memo(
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

function LessonsScreen() {
  const dispatch = useDispatch();
  const { height: screenHeight } = Dimensions.get("window");
  const commentsListRef = useRef<FlatList>(null);
  const params = useGlobalSearchParams();
  const flatListRef = useRef<FlatList>(null);
  const insets = useSafeAreaInsets();

  // Track which video is currently visible
  const [viewableItemIndex, setViewableItemIndex] = useState(0);
  const [lessonId, setLessonId] = useState<string>("");
  const [isBottomSheetVisible, setIsBottomSheetVisible] = useState(false);
  const [comment, setComment] = useState<string>("");
  const [isVideoEnded, setIsVideoEnded] = useState(false);
  const [hasSubmittedQuiz, setHasSubmittedQuiz] = useState(false);
  const [isLessonQuizModalVisible, setIsLessonQuizModalVisible] =
    useState(false);
  const [isCourseCompletedModalVisible, setIsCourseCompletedModalVisible] =
    useState(false);
  const [quizAnswers, setQuizAnswers] = useState<any>({});
  const [quizId, setQuizId] = useState<string>("");

  // Redux state with memoized selector
  const {
    courseLessons,
    isCommenting,
    success,
    isLoading,
    isCommentLoading,
    lessonComments,
    lessonQuizQuestions,
    isLoadingLessonQuiz,
    isLessonQuizSuccess,
    isSubmittingQuiz,
    quizScore,
    isQuizSubmitted,
  } = useSelector((state: any) => state.lessons);

  // Load course lessons on mount with InteractionManager for better performance
  useEffect(() => {
    const task = InteractionManager.runAfterInteractions(() => {
      // @ts-ignore
      dispatch(getCourseLessons(params.id));
    });

    return () => task.cancel();
  }, [dispatch, params.id]);

  // Handle success states
  useEffect(() => {
    if (success) {
      setComment("");
    }

    if (isQuizSubmitted && hasSubmittedQuiz) {
      const nextIndex = viewableItemIndex + 1;
      if (nextIndex < courseLessons.length) {
        flatListRef.current?.scrollToIndex({
          index: nextIndex,
          animated: true,
        });
      }
      setIsLessonQuizModalVisible(false);
      setQuizId("");
      dispatch(reset());
    }
  }, [
    success,
    isQuizSubmitted,
    hasSubmittedQuiz,
    viewableItemIndex,
    dispatch,
    courseLessons.length,
  ]);

  // Scroll to first unwatched lesson
  useEffect(() => {
    if (courseLessons && courseLessons.length > 0) {
      const firstUnwatchedIndex = courseLessons.findIndex(
        (lesson: CourseLesson) => lesson.watched === false
      );

      if (firstUnwatchedIndex !== -1) {
        setViewableItemIndex(firstUnwatchedIndex);

        // Use InteractionManager to ensure smooth scrolling
        const task = InteractionManager.runAfterInteractions(() => {
          flatListRef.current?.scrollToIndex({
            index: firstUnwatchedIndex,
            animated: false,
          });
        });

        return () => task.cancel();
      }
    }
  }, [courseLessons]);

  // Optimized viewable items handler
  const onViewableItemsChanged = useCallback(({ viewableItems }: any) => {
    if (viewableItems.length > 0) {
      setViewableItemIndex(viewableItems[0].index);
      setHasSubmittedQuiz(false);
    }
  }, []);

  // Memoized viewability config
  const viewabilityConfig = useMemo(
    () => ({
      itemVisiblePercentThreshold: 50,
      minimumViewTime: 100,
      waitForInteraction: false,
    }),
    []
  );

  // Memoize the enhanced data to prevent unnecessary re-renders
  const enhancedData = useMemo(() => {
    if (!courseLessons || courseLessons.length === 0) return [];

    return courseLessons.map((item: HomeLessonVideo, index: number) => ({
      ...item,
      isVisible: index === viewableItemIndex,
    }));
  }, [courseLessons, viewableItemIndex]);

  // Optimized callback handlers
  const handleCommentOnLesson = useCallback(
    (content: string) => {
      // @ts-ignore
      dispatch(commentOnLesson({ lessonId, content }));
      setComment("");
    },
    [dispatch, lessonId]
  );

  const handleSubmitQuiz = useCallback(() => {
    // @ts-ignore
    dispatch(submitQuiz({ answers: quizAnswers, quiz_id: quizId }));
  }, [dispatch, quizAnswers, quizId]);

  const handleLikeComment = useCallback(
    (id: string, isLiked: boolean) => {
      // @ts-ignore
      dispatch(likeAComment({ id, isLiked }));
    },
    [dispatch]
  );

  const handleCloseBottomSheet = useCallback(() => {
    Keyboard.dismiss();
    setIsBottomSheetVisible(false);
  }, []);

  const handleVideoEnd = useCallback(
    (index: number) => {
      const nextIndex = index + 1;
      const currentLesson = courseLessons[index];
      const hasQuiz = currentLesson.quiz_questions?.length > 0;

      if (hasQuiz && !hasSubmittedQuiz) {
        setIsLessonQuizModalVisible(true);
        const id = currentLesson.quiz_questions[0].id.toString();
        setQuizId(id);
        // @ts-ignore
        dispatch(getLessonQuiz(id));
        return;
      }

      if (nextIndex < courseLessons.length) {
        flatListRef.current?.scrollToIndex({
          index: nextIndex,
          animated: true,
        });
      } else if (nextIndex === courseLessons.length) {
        setIsCourseCompletedModalVisible(true);
      }
    },
    [courseLessons, hasSubmittedQuiz, dispatch]
  );

  const handleShowComments = useCallback(
    (itemId: string) => {
      // @ts-ignore
      dispatch(getLessonComments(itemId));
      setLessonId(itemId);
      setIsBottomSheetVisible(true);
    },
    [dispatch]
  );

  const handleLikeLesson = useCallback(
    (itemId: string) => {
      // @ts-ignore
      dispatch(likeALesson(itemId));
    },
    [dispatch]
  );

  const handleShowLessonQuiz = useCallback(
    (item: CourseLesson) => {
      if (item.quiz_questions.length > 0) {
        // @ts-ignore
        dispatch(getLessonQuiz(item.quiz_questions[0].id.toString()));
        setIsLessonQuizModalVisible(true);
      }
    },
    [dispatch]
  );

  // Memoized render function
  const renderItem = useCallback(
    ({ item, index }: { item: CourseLesson; index: number }) => (
      <View key={`lesson-${item.id}-${index}`} style={{ height: screenHeight }}>
        <LessonVideoPlayer
          item={{ ...item }}
          isQuizVisible={isLessonQuizModalVisible}
          isCourseCompletedModalVisible={isCourseCompletedModalVisible}
          onVideoEnd={() => handleVideoEnd(index)}
          onVideoStart={() => setIsVideoEnded(false)}
          onLikeOrUnlikeLesson={() => handleLikeLesson(item.id.toString())}
          showLessonQuizModal={() => handleShowLessonQuiz(item)}
          onShowComments={() => handleShowComments(item.id.toString())}
        />
      </View>
    ),
    [
      screenHeight,
      isLessonQuizModalVisible,
      isCourseCompletedModalVisible,
      handleVideoEnd,
      handleLikeLesson,
      handleShowLessonQuiz,
      handleShowComments,
    ]
  );

  // Memoized render function for comments
  const renderCommentItem = useCallback(
    ({ item }: { item: LessonComment }) => (
      <CommentItem
        key={item.comment_id?.toString()}
        item={item}
        onLikeComment={handleLikeComment}
      />
    ),
    [handleLikeComment]
  );

  // Memoized key extractors
  const keyExtractor = useCallback(
    (item: CourseLesson, index: number) =>
      `lesson-${item.id}-${index}` || index.toString(),
    []
  );

  const commentKeyExtractor = useCallback(
    (item: LessonComment) => `comment-${item.comment_id}`,
    []
  );

  // Memoized item layout
  const getItemLayout = useCallback(
    (data: any, index: number) => ({
      length: screenHeight,
      offset: screenHeight * index,
      index,
    }),
    [screenHeight]
  );

  // Memoized FlatList props for main content
  const mainFlatListProps = useMemo(
    () => ({
      ref: flatListRef,
      data: enhancedData,
      renderItem,
      keyExtractor,
      pagingEnabled: true,
      snapToAlignment: "start" as const,
      decelerationRate: "fast" as const,
      scrollEnabled: isVideoEnded,
      style: { flex: 1 },
      showsVerticalScrollIndicator: false,
      viewabilityConfig,
      onViewableItemsChanged,
      getItemLayout,
      keyboardShouldPersistTaps: "handled" as const,
      keyboardDismissMode: "interactive" as const,
      removeClippedSubviews: true,
      maxToRenderPerBatch: 1,
      windowSize: 2,
      initialNumToRender: 1,
      updateCellsBatchingPeriod: 50,
    }),
    [
      enhancedData,
      renderItem,
      keyExtractor,
      isVideoEnded,
      viewabilityConfig,
      onViewableItemsChanged,
      getItemLayout,
    ]
  );

  // Memoized FlatList props for comments - matching HomeScreen pattern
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
      initialNumToRender: 8,
      maxToRenderPerBatch: 8,
      updateCellsBatchingPeriod: 100,
      windowSize: 8,
      removeClippedSubviews: Platform.OS === "android",
      renderItem: renderCommentItem,
      keyExtractor: commentKeyExtractor,
      ListFooterComponent: CommentListFooter,
      ListEmptyComponent: EmptyComments,
    }),
    [lessonComments, renderCommentItem, commentKeyExtractor]
  );

  // Main content wrapper - simplified without KeyboardAvoidingView conflicts
  const MainContentWrapper = useMemo(() => {
    return ({ children }: { children: React.ReactNode }) => (
      <View style={{ flex: 1 }}>{children}</View>
    );
  }, []);

  return (
    <>
      <MainContentWrapper>
        {isLoading ? (
          <LoadingSpinner />
        ) : (
          courseLessons &&
          courseLessons.length > 0 && (
            <View className="flex-1 w-full bg-white dark:bg-black">
              <FlatList {...mainFlatListProps} />
            </View>
          )
        )}
      </MainContentWrapper>

      <BottomSheet
        isVisible={isBottomSheetVisible}
        onClose={handleCloseBottomSheet}
        enablePanDownToClose={true}
        avoidKeyboard={true}
      >
        {/* Match HomeScreen's keyboard handling pattern exactly */}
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

            {/* Comment Input - Match HomeScreen's exact pattern */}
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

      <LessonQuizModal
        visible={isLessonQuizModalVisible}
        onClose={() => {
          setHasSubmittedQuiz(true);
          setIsLessonQuizModalVisible(false);
          const nextIndex = viewableItemIndex + 1;
          if (nextIndex < courseLessons.length) {
            flatListRef.current?.scrollToIndex({
              index: nextIndex,
              animated: true,
            });
          } else {
            router.push("/(dashboard)");
          }
        }}
        onSubmit={handleSubmitQuiz}
        isLoading={isLoadingLessonQuiz}
        isSuccess={isLessonQuizSuccess}
        questions={lessonQuizQuestions}
        quizScore={quizScore}
        isQuizSubmitting={isSubmittingQuiz}
        setQuizAnswers={setQuizAnswers}
      />

      <CourseCompletedModal
        visible={isCourseCompletedModalVisible}
        onClose={() => {
          setIsCourseCompletedModalVisible(false);
          router.push("/(dashboard)");
        }}
      />
    </>
  );
}

export default React.memo(LessonsScreen);
